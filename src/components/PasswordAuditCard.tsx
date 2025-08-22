import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Eye, EyeOff, Scan, AlertCircle, CheckCircle2, XCircle } from "lucide-react";

interface AuditResult {
  score: number;
  verdict: 'CRITICAL' | 'WEAK' | 'MODERATE' | 'STRONG' | 'EXCELLENT';
  entropy: number;
  estimatedCrackTime: string;
  issues: string[];
  suggestions: string[];
}

interface PasswordAuditCardProps {
  onAuditComplete: (result: AuditResult) => void;
}

export const PasswordAuditCard = ({ onAuditComplete }: PasswordAuditCardProps) => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isAuditing, setIsAuditing] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);

  const analyzePassword = (pwd: string): AuditResult => {
    let score = 0;
    const issues: string[] = [];
    const suggestions: string[] = [];
    
    // Length analysis
    if (pwd.length >= 12) score += 25;
    else if (pwd.length >= 8) score += 15;
    else issues.push("Password too short");
    
    // Character variety
    if (/[a-z]/.test(pwd)) score += 10;
    else issues.push("Missing lowercase letters");
    
    if (/[A-Z]/.test(pwd)) score += 10;
    else issues.push("Missing uppercase letters");
    
    if (/[0-9]/.test(pwd)) score += 10;
    else issues.push("Missing numbers");
    
    if (/[^a-zA-Z0-9]/.test(pwd)) score += 15;
    else issues.push("Missing special characters");
    
    // Common patterns
    if (!/(.)\1{2,}/.test(pwd)) score += 10;
    else issues.push("Repeated characters detected");
    
    if (!/123|abc|qwerty|password/i.test(pwd)) score += 10;
    else issues.push("Common patterns detected");
    
    // Dictionary words (simplified)
    const commonWords = ['password', 'admin', 'user', 'login', 'welcome'];
    if (!commonWords.some(word => pwd.toLowerCase().includes(word))) score += 10;
    else issues.push("Dictionary words detected");
    
    // Determine verdict
    let verdict: AuditResult['verdict'];
    if (score >= 85) verdict = 'EXCELLENT';
    else if (score >= 70) verdict = 'STRONG';
    else if (score >= 50) verdict = 'MODERATE';
    else if (score >= 30) verdict = 'WEAK';
    else verdict = 'CRITICAL';
    
    // Calculate entropy (simplified)
    const charset = (/[a-z]/.test(pwd) ? 26 : 0) + 
                   (/[A-Z]/.test(pwd) ? 26 : 0) + 
                   (/[0-9]/.test(pwd) ? 10 : 0) + 
                   (/[^a-zA-Z0-9]/.test(pwd) ? 32 : 0);
    const entropy = Math.log2(Math.pow(charset, pwd.length));
    
    // Estimate crack time
    const guessesPerSecond = 1e9; // 1 billion guesses per second (optimistic for attacker)
    const totalGuesses = Math.pow(charset, pwd.length) / 2;
    const seconds = totalGuesses / guessesPerSecond;
    
    let estimatedCrackTime: string;
    if (seconds < 60) estimatedCrackTime = "< 1 minute";
    else if (seconds < 3600) estimatedCrackTime = `${Math.round(seconds / 60)} minutes`;
    else if (seconds < 86400) estimatedCrackTime = `${Math.round(seconds / 3600)} hours`;
    else if (seconds < 31536000) estimatedCrackTime = `${Math.round(seconds / 86400)} days`;
    else estimatedCrackTime = `${Math.round(seconds / 31536000)} years`;
    
    // Add suggestions
    if (pwd.length < 12) suggestions.push("Use at least 12 characters");
    if (!/[a-z]/.test(pwd)) suggestions.push("Include lowercase letters");
    if (!/[A-Z]/.test(pwd)) suggestions.push("Include uppercase letters");
    if (!/[0-9]/.test(pwd)) suggestions.push("Include numbers");
    if (!/[^a-zA-Z0-9]/.test(pwd)) suggestions.push("Include special characters");
    if (score < 70) suggestions.push("Consider using a passphrase");
    
    return { score, verdict, entropy, estimatedCrackTime, issues, suggestions };
  };

  const handleAudit = async () => {
    if (!password.trim()) return;
    
    setIsAuditing(true);
    
    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const auditResult = analyzePassword(password);
    setResult(auditResult);
    onAuditComplete(auditResult);
    setIsAuditing(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-status-safe";
    if (score >= 70) return "text-primary";
    if (score >= 50) return "text-accent";
    if (score >= 30) return "text-status-warning";
    return "text-status-critical";
  };

  const getVerdictIcon = (verdict: string) => {
    switch (verdict) {
      case 'EXCELLENT':
      case 'STRONG':
        return <CheckCircle2 className="h-4 w-4 text-status-safe" />;
      case 'MODERATE':
        return <AlertCircle className="h-4 w-4 text-accent" />;
      default:
        return <XCircle className="h-4 w-4 text-status-critical" />;
    }
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-mono text-muted-foreground flex items-center gap-2">
          <Scan className="h-4 w-4" />
          PASSWORD AUDIT
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password to audit..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pr-10 bg-input border-border font-mono text-sm"
              onKeyDown={(e) => e.key === 'Enter' && handleAudit()}
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1 h-6 w-6 p-0"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            </Button>
          </div>
          
          <Button 
            onClick={handleAudit}
            disabled={!password.trim() || isAuditing}
            className="w-full font-mono text-xs"
            size="sm"
          >
            {isAuditing ? "ANALYZING..." : "RUN AUDIT"}
          </Button>
        </div>

        {result && (
          <div className="space-y-3 pt-2 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {getVerdictIcon(result.verdict)}
                <span className="font-mono text-sm font-bold">{result.verdict}</span>
              </div>
              <div className={`font-mono text-lg font-bold ${getScoreColor(result.score)}`}>
                {result.score}/100
              </div>
            </div>
            
            <Progress value={result.score} className="h-2" />
            
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-muted-foreground">Entropy:</span>
                <div className="font-mono font-bold">{result.entropy.toFixed(1)} bits</div>
              </div>
              <div>
                <span className="text-muted-foreground">Crack Time:</span>
                <div className="font-mono font-bold">{result.estimatedCrackTime}</div>
              </div>
            </div>
            
            {result.issues.length > 0 && (
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground">Issues:</span>
                {result.issues.slice(0, 2).map((issue, i) => (
                  <Badge key={i} variant="destructive" className="text-xs font-mono mr-1">
                    {issue}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};