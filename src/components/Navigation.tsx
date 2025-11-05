import { Link } from "react-router-dom";
import { Search, ShoppingCart, User } from "lucide-react";
import franzLogo from "@/assets/franz-logo.png";

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-sm z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/search" className="text-foreground hover:text-primary transition-colors uppercase tracking-wide text-sm font-medium">
            Suche
          </Link>
          
          <Link to="/" className="flex items-center">
            <img src={franzLogo} alt="FRANZ." className="h-6" />
          </Link>
          
          <div className="flex items-center gap-8">
            <Link to="/cart" className="text-foreground hover:text-primary transition-colors uppercase tracking-wide text-sm font-medium">
              Warenkorb
            </Link>
            <Link to="/account" className="text-foreground hover:text-primary transition-colors uppercase tracking-wide text-sm font-medium">
              Account
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
