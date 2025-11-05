import Navigation from "@/components/Navigation";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Search = () => {
  const products = [
    {
      id: 1,
      name: "Vintage Nike Sneakers",
      price: 45,
      size: "42",
      condition: "Sehr gut",
      category: "Schuhe",
      seller: "Max M.",
    },
    {
      id: 2,
      name: "Levi's Jeans 501",
      price: 35,
      size: "M",
      condition: "Gut",
      category: "Kleidung",
      seller: "Anna K.",
    },
    {
      id: 3,
      name: "Lederjacke Vintage",
      price: 89,
      size: "L",
      condition: "Sehr gut",
      category: "Kleidung",
      seller: "Tom S.",
    },
    {
      id: 4,
      name: "Sonnenbrille Ray-Ban",
      price: 55,
      size: "One Size",
      condition: "Wie neu",
      category: "Accessoires",
      seller: "Lisa W.",
    },
    {
      id: 5,
      name: "Adidas Sneakers",
      price: 40,
      size: "40",
      condition: "Gut",
      category: "Schuhe",
      seller: "Paul R.",
    },
    {
      id: 6,
      name: "Vintage Gürtel",
      price: 15,
      size: "95cm",
      condition: "Gut",
      category: "Accessoires",
      seller: "Marie L.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-6">Suche</h1>
            <div className="relative max-w-2xl">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Wonach suchst du?"
                className="pl-12 py-6 text-lg border-2 rounded-full"
              />
            </div>
          </div>

          <div className="flex gap-3 mb-8 flex-wrap">
            <Badge variant="secondary" className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
              Alle
            </Badge>
            <Badge variant="outline" className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
              Schuhe
            </Badge>
            <Badge variant="outline" className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
              Kleidung
            </Badge>
            <Badge variant="outline" className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
              Accessoires
            </Badge>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="aspect-square bg-muted flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                  {product.category === "Schuhe" && "👟"}
                  {product.category === "Kleidung" && "👕"}
                  {product.category === "Accessoires" && "👜"}
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">{product.price}€</span>
                    <Badge variant="secondary">{product.condition}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Größe: {product.size}</span>
                    <span>{product.seller}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
