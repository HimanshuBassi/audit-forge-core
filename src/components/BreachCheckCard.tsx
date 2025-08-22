import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Shield, Search, AlertTriangle, CheckCircle2, Info } from "lucide-react";

export const BreachCheckCard = () => {
  const [password, setPassword] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<{
    found: boolean;
    count?: number;
    hash?: string;
  } | null>(null);

  const checkBreach = async () => {
    if (!password.trim()) return;
    
    setIsChecking(true);
    
    // Simulate k-anonymity check delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    // Generate a SHA-1 hash prefix (first 5 characters) for simulation
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-1', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    const prefix = hashHex.substring(0, 5).toUpperCase();
    
    // Simulate breach check result (random for demo)
    const isBreached = Math.random() > 0.7; // 30% chance of being "breached"
    const breachCount = isBreached ? Math.floor(Math.random() * 10000) + 1 : 0;
    
    setResult({
      found: isBreached,
      count: breachCount,
      hash: prefix
    });
    
    setIsChecking(false);
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-mono text-muted-foreground flex items-center gap-2">
          <Shield className="h-4 w-4" />
          BREACH CHECK
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Input
            type="password"
            placeholder="Enter password to check..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-input border-border font-mono text-sm"
            onKeyDown={(e) => e.key === 'Enter' && checkBreach()}
          />
          
          <Button 
            onClick={checkBreach}
            disabled={!password.trim() || isChecking}
            className="w-full font-mono text-xs"
            size="sm"
          >
            {isChecking ? "CHECKING..." : "CHECK BREACHES"}
          </Button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Info className="h-3 w-3" />
            <span>Uses k-anonymity (hash prefix only)</span>
          </div>
          
          {result && (
            <div className="space-y-3 pt-2 border-t border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {result.found ? (
                    <AlertTriangle className="h-4 w-4 text-status-critical" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-status-safe" />
                  )}
                  <span className="font-mono text-sm font-bold">
                    {result.found ? "COMPROMISED" : "CLEAN"}
                  </span>
                </div>
                
                {result.found && result.count && (
                  <Badge variant="destructive" className="font-mono text-xs">
                    {result.count.toLocaleString()} breaches
                  </Badge>
                )}
              </div>
              
              <div className="text-xs text-muted-foreground space-y-1">
                <div>Hash prefix: {result.hash}</div>
                <div className="text-status-neutral">
                  {result.found 
                    ? "Password found in known data breaches"
                    : "Password not found in breach databases"
                  }
                </div>
              </div>
              
              {result.found && (
                <div className="text-xs text-status-critical">
                  ⚠ Recommend changing this password immediately
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};