import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import franzLogo from "@/assets/franz-logo.png";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const { login } = useAuth(); // Zugriff auf den Auth-Context
  const navigate = useNavigate(); // Navigation

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Funktionalität wird später hinzugefügt
    console.log("Form submitted:", { email, password });

    // Login-Status setzen und zur Account-Seite navigieren
    login();
    navigate("/account")
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <img src={franzLogo} alt="FRANZ." className="h-8" />
          </div>
          <div className="text-center">
            <CardTitle className="text-2xl font-bold">
              {isLogin ? "Anmelden" : "Registrieren"}
            </CardTitle>
            <CardDescription className="mt-2">
              {isLogin 
                ? "Melden Sie sich mit Ihren Zugangsdaten an" 
                : "Erstellen Sie ein neues Konto"}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-Mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="franz@test.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Passwort</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {isLogin && (
              <div className="text-right">
                <Link to="#" className="text-sm text-primary hover:underline">
                  Passwort vergessen?
                </Link>
              </div>
            )}
            <Button type="submit" className="w-full">
              {isLogin ? "Anmelden" : "Registrieren"}
            </Button>
          </form>
          
          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">
              {isLogin ? "Noch kein Konto? " : "Bereits ein Konto? "}
            </span>
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline font-medium"
            >
              {isLogin ? "Jetzt registrieren" : "Anmelden"}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;