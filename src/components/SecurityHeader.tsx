import { Shield, Activity, Clock, AlertTriangle } from "lucide-react";

export const SecurityHeader = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-card border border-border rounded-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-primary" />
          <div>
            <h1 className="text-xl font-mono font-bold text-foreground">PASSWORD SECURITY LAB</h1>
            <p className="text-xs text-muted-foreground font-mono">AUDIT • ANALYZE • SECURE</p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-xs font-mono">
          <Activity className="h-3 w-3 text-status-safe" />
          <span className="text-muted-foreground">SYSTEM ACTIVE</span>
        </div>
        
        <div className="flex items-center gap-2 text-xs font-mono">
          <Clock className="h-3 w-3 text-status-neutral" />
          <span className="text-muted-foreground">{new Date().toLocaleTimeString()}</span>
        </div>
        
        <div className="flex items-center gap-2 text-xs font-mono">
          <AlertTriangle className="h-3 w-3 text-status-warning" />
          <span className="text-muted-foreground">LOCAL MODE</span>
        </div>
      </div>
    </header>
  );
};