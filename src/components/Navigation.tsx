import { Link } from "react-router-dom";
import { Search, ShoppingCart, User } from "lucide-react";
import franzLogo from "@/assets/franz-logo.png";
import { useAuth } from "@/context/AuthContext";

const Navigation = () => {
  const { isLoggedIn, logout } = useAuth();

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
            {isLoggedIn ? (
              <>
                <Link to="/account" className="text-foreground hover:text-primary transition-colors uppercase tracking-wide text-sm font-medium">
                  Account
                </Link>
                <button
                  onClick={logout}
                  className="text-foreground hover:text-primary transition-colors uppercase tracking-wide text-sm font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="text-foreground hover:text-primary transition-colors uppercase tracking-wide text-sm font-medium">
                Log in
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
