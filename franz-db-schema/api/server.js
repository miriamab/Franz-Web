const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors({ origin: "http://localhost:8080" }));
app.use(express.json());

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://franz_user:franz_password@localhost:5432/franz_db",
});

// Health
app.get("/api/health", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT 1 as ok");
    res.json({ ok: true, db: !!rows });
  } catch (err) {
    console.error("health error:", err);
    res.status(500).json({ ok: false, error: String(err) });
  }
});

// GET /api/products
app.get("/api/products", async (req, res) => {
  try {
    // try to map several common column namings into a consistent response shape
    const q = `
      SELECT
        COALESCE(product_id, id) AS id,
        COALESCE(name, title) AS name,
        COALESCE(originalprice, original_price, price) AS original_price,
        COALESCE(available_quantity, availablequantity, stock, quantity) AS available_quantity,
        COALESCE("condition", product_condition, is_new) AS condition,
        COALESCE(category_id, categoryid) AS category_id,
        COALESCE(images, pics, image_urls) AS images,
        *
      FROM products
      LIMIT 100
    `;
    const { rows } = await pool.query(q);
    res.json(rows.map(r => ({
      id: r.id,
      name: r.name,
      original_price: r.original_price,
      available_quantity: r.available_quantity,
      condition: r.condition,
      category_id: r.category_id,
      images: r.images,
      raw: r
    })));
  } catch (err) {
    console.error("GET /api/products error:", err);
    res.status(500).json({ error: "db error", details: String(err) });
  }
});

// GET /api/products/:id
app.get("/api/products/:id", async (req, res) => {
  try {
    const q = `
      SELECT
        COALESCE(product_id, id) AS id,
        COALESCE(name, title) AS name,
        COALESCE(originalprice, original_price, price) AS original_price,
        COALESCE(available_quantity, availablequantity, stock, quantity) AS available_quantity,
        COALESCE("condition", product_condition, is_new) AS condition,
        COALESCE(category_id, categoryid) AS category_id,
        COALESCE(images, pics, image_urls) AS images,
        *
      FROM products
      WHERE COALESCE(product_id::text, id::text) = $1
      LIMIT 1
    `;
    const { rows } = await pool.query(q, [req.params.id]);
    res.json(rows[0] || null);
  } catch (err) {
    console.error("GET /api/products/:id error:", err);
    res.status(500).json({ error: "db error", details: String(err) });
  }
});

// GET /api/cart/:userId
app.get("/api/cart/:userId", async (req, res) => {
  const userId = req.params.userId;
  try {
    // try typical cart table names and product join
    const q = `
      SELECT
        COALESCE(c.cart_id, c.id) AS cart_id,
        COALESCE(c.user_id, c.nutzer_id, c.buyer_id) AS user_id,
        COALESCE(c.product_id, c.productid) AS product_id,
        COALESCE(c.quantity, c.menge, 1) AS quantity,
        COALESCE(p.product_id, p.id) AS product_id_from_product,
        COALESCE(p.name, p.title) AS product_name,
        COALESCE(p.originalprice, p.original_price, p.price) AS product_price,
        p.*
      FROM carts c
      LEFT JOIN products p ON COALESCE(p.product_id::text, p.id::text) = COALESCE(c.product_id::text, c.productid::text)
      WHERE COALESCE(c.user_id::text, c.nutzer_id::text, c.buyer_id::text) = $1
    `;
    const { rows } = await pool.query(q, [userId]);
    res.json(rows);
  } catch (err) {
    console.error("GET /api/cart/:userId error:", err);
    res.status(500).json({ error: "db error", details: String(err) });
  }
});

// POST /api/cart   body: { userId, productId, quantity }
app.post("/api/cart", async (req, res) => {
  const { userId, productId, quantity } = req.body || {};
  if (!userId || !productId || quantity == null) {
    return res.status(400).json({ error: "userId, productId and quantity are required" });
  }

  try {
    // try to find existing entry (support common column names)
    const findQ = `
      SELECT * FROM carts
      WHERE COALESCE(user_id::text, nutzer_id::text, buyer_id::text) = $1
        AND COALESCE(product_id::text, productid::text) = $2
      LIMIT 1
    `;
    const found = await pool.query(findQ, [String(userId), String(productId)]);

    if (found.rows.length) {
      const updQ = `
        UPDATE carts
        SET quantity = $1
        WHERE COALESCE(user_id::text, nutzer_id::text, buyer_id::text) = $2
          AND COALESCE(product_id::text, productid::text) = $3
      `;
      await pool.query(updQ, [quantity, String(userId), String(productId)]);
      return res.json({ ok: true, action: "updated" });
    } else {
      // try insert with common column naming variants
      // prefer (user_id, product_id, quantity) if available
      const insQ = `
        INSERT INTO carts (user_id, product_id, quantity)
        VALUES ($1, $2, $3)
      `;
      try {
        await pool.query(insQ, [userId, productId, quantity]);
        return res.json({ ok: true, action: "inserted" });
      } catch (insErr) {
        // fallback: try alternative column names
        const insQ2 = `
          INSERT INTO carts (nutzer_id, productid, menge)
          VALUES ($1, $2, $3)
        `;
        await pool.query(insQ2, [userId, productId, quantity]);
        return res.json({ ok: true, action: "inserted-fallback" });
      }
    }
  } catch (err) {
    console.error("POST /api/cart error:", err);
    res.status(500).json({ error: "db error", details: String(err) });
  }
});

// simple user endpoint (read-only)
app.get("/api/users/:id", async (req, res) => {
  try {
    const q = `
      SELECT
        COALESCE(user_id, id, nutzer_id) AS id,
        COALESCE(name, fullname) AS name,
        COALESCE(email, e_mail) AS email,
        COALESCE(address, adresse) AS address,
        COALESCE(balance, kontostand) AS balance,
        *
      FROM users
      WHERE COALESCE(user_id::text, id::text, nutzer_id::text) = $1
      LIMIT 1
    `;
    const { rows } = await pool.query(q, [req.params.id]);
    res.json(rows[0] || null);
  } catch (err) {
    console.error("GET /api/users/:id error:", err);
    res.status(500).json({ error: "db error", details: String(err) });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API listening on ${PORT}`));