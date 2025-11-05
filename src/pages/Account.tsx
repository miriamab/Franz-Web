import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const Account = () => {
  const orders = [
    {
      id: "12345",
      date: "12.10.2025",
      status: "Versendet",
      total: 45,
      items: 1,
    },
    {
      id: "12344",
      date: "08.10.2025",
      status: "Zugestellt",
      total: 35,
      items: 1,
    },
  ];

  const listings = [
    {
      id: 1,
      name: "Vintage Jacke",
      price: 55,
      status: "Aktiv",
      views: 23,
    },
    {
      id: 2,
      name: "Sneakers Weiß",
      price: 40,
      status: "Verkauft",
      views: 45,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Mein Account</h1>
            <p className="text-muted-foreground">Level 2 • 8% Rabatt auf alle Käufe</p>
          </div>

          <Tabs defaultValue="orders" className="space-y-6">
            <TabsList className="bg-secondary">
              <TabsTrigger value="orders">Bestellungen</TabsTrigger>
              <TabsTrigger value="listings">Meine Artikel</TabsTrigger>
              <TabsTrigger value="profile">Profil</TabsTrigger>
            </TabsList>

            <TabsContent value="orders" className="space-y-4">
              {orders.map((order) => (
                <Card key={order.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">
                        Bestellung #{order.id}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {order.date} • {order.items} Artikel
                      </p>
                    </div>
                    <div className="text-right flex items-center gap-6">
                      <div>
                        <p className="text-2xl font-bold">{order.total}€</p>
                        <Badge variant={order.status === "Zugestellt" ? "default" : "secondary"}>
                          {order.status}
                        </Badge>
                      </div>
                      <Button variant="outline" className="rounded-full">
                        Details
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="listings" className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <p className="text-muted-foreground">
                  {listings.length} Artikel
                </p>
                <Button className="rounded-full bg-primary hover:bg-primary/90">
                  Neuer Artikel
                </Button>
              </div>
              
              {listings.map((listing) => (
                <Card key={listing.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center text-4xl">
                        👕
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1">
                          {listing.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {listing.views} Aufrufe
                        </p>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-6">
                      <div>
                        <p className="text-2xl font-bold">{listing.price}€</p>
                        <Badge variant={listing.status === "Aktiv" ? "default" : "secondary"}>
                          {listing.status}
                        </Badge>
                      </div>
                      <Button variant="outline" className="rounded-full">
                        Bearbeiten
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="profile">
              <Card className="p-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Persönliche Daten</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm text-muted-foreground">Name</label>
                        <p className="font-medium">Max Mustermann</p>
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground">E-Mail</label>
                        <p className="font-medium">max@example.com</p>
                      </div>
                      <div>
                        <label className="text-sm text-muted-foreground">Level</label>
                        <p className="font-medium">Level 2 (8% Rabatt)</p>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" className="rounded-full">
                    Profil bearbeiten
                  </Button>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Account;
