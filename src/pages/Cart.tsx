import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Trash2 } from "lucide-react";

const Cart = () => {
  const cartItems = [
    {
      id: 1,
      name: "Vintage Nike Sneakers",
      price: 45,
      size: "42",
      seller: "Max M.",
    },
    {
      id: 2,
      name: "Levi's Jeans 501",
      price: 35,
      size: "M",
      seller: "Anna K.",
    },
  ];

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Warenkorb</h1>

          {cartItems.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground text-lg mb-4">
                Dein Warenkorb ist leer
              </p>
              <Button variant="outline" className="rounded-full">
                Weiter shoppen
              </Button>
            </Card>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <Card key={item.id} className="p-6">
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center text-4xl flex-shrink-0">
                      👟
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Größe: {item.size} • Verkäufer: {item.seller}
                      </p>
                    </div>
                    <div className="text-right flex items-center gap-6">
                      <span className="text-2xl font-bold">{item.price}€</span>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}

              <Card className="p-6 bg-secondary/30">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Zwischensumme</span>
                    <span className="font-medium">{total}€</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Versand</span>
                    <span className="font-medium">5,90€</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center text-xl">
                    <span className="font-bold">Gesamt</span>
                    <span className="font-bold">{total + 5.9}€</span>
                  </div>
                  <Button className="w-full py-6 text-lg rounded-full bg-primary hover:bg-primary/90">
                    Zur Kasse
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
