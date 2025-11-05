import Navigation from "@/components/Navigation";
import franzCharacter from "@/assets/franz-character.png";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center md:justify-start">
              <img 
                src={franzCharacter} 
                alt="Franz Character" 
                className="w-64 h-64 md:w-80 md:h-80 object-contain animate-float"
              />
            </div>
            
            <div className="text-center md:text-left space-y-8">
              <div>
                <h1 className="text-7xl md:text-8xl font-black tracking-tighter mb-4">
                  FRANZ<span className="text-primary">.</span>
                </h1>
                <p className="text-3xl md:text-4xl font-light">
                  finds good stuff.
                </p>
              </div>
              
              <div className="pt-8">
                <Link to="/search">
                  <Button 
                    size="lg" 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-12 py-6 text-lg rounded-full"
                  >
                    Entdecken
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-20 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Kategorien</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/search?category=${category.name}`}
                className="group"
              >
                <div className="bg-card rounded-2xl p-8 text-center hover:shadow-lg transition-all hover:scale-105">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <h2 className="text-4xl font-bold">Wie es funktioniert</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl mx-auto">
                1
              </div>
              <h3 className="text-xl font-medium">Stöbern</h3>
              <p className="text-muted-foreground">
                Entdecke einzigartige Secondhand-Artikel
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl mx-auto">
                2
              </div>
              <h3 className="text-xl font-medium">Kaufen</h3>
              <p className="text-muted-foreground">
                Sichere dir deine Lieblingsstücke
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl mx-auto">
                3
              </div>
              <h3 className="text-xl font-medium">Genießen</h3>
              <p className="text-muted-foreground">
                Freue dich über dein gutes Stück
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const categories = [
  { name: "Schuhe", icon: "👟" },
  { name: "Kleidung", icon: "👕" },
  { name: "Accessoires", icon: "👜" },
  { name: "Uhren", icon: "⌚" },
];

export default Index;
