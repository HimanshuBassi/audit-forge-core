import { Badge } from "@/components/ui/badge";
import { Cpu, Network, Shield, Database, Clock } from "lucide-react";

export const StatusIndicators = () => {
  return (
    <div className="flex items-center justify-between p-3 bg-secondary border border-border rounded-sm">
      <div className="flex items-center gap-6">
        {/* System Status */}
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-status-safe animate-pulse" />
          <span className="text-xs font-mono text-muted-foreground">SYSTEM</span>
        </div>
        
        {/* CPU Load */}
        <div className="flex items-center gap-2">
          <Cpu className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs font-mono text-muted-foreground">CPU: 12%</span>
        </div>
        
        {/* Memory */}
        <div className="flex items-center gap-2">
          <Database className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs font-mono text-muted-foreground">MEM: 256MB</span>
        </div>
        
        {/* Network */}
        <div className="flex items-center gap-2">
          <Network className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs font-mono text-muted-foreground">NET: LOCAL</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Security Level */}
        <div className="flex items-center gap-2">
          <Shield className="h-3 w-3 text-status-safe" />
          <Badge variant="outline" className="text-xs font-mono">
            SECURE
          </Badge>
        </div>
        
        {/* Rate Limits */}
        <div className="flex items-center gap-2">
          <Clock className="h-3 w-3 text-muted-foreground" />
          <span className="text-xs font-mono text-muted-foreground">RATE: 100/min</span>
        </div>
        
        {/* Uptime */}
        <div className="text-xs font-mono text-muted-foreground">
          UPTIME: 2h 34m
        </div>
      </div>
    </div>
  );
};