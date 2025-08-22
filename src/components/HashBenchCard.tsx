import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Cpu, Timer, Settings } from "lucide-react";

export const HashBenchCard = () => {
  const [memorySize, setMemorySize] = useState([32]);
  const [iterations, setIterations] = useState([3]);
  const [parallelism, setParallelism] = useState([1]);
  const [isBenchmarking, setIsBenchmarking] = useState(false);
  const [lastBenchmark, setLastBenchmark] = useState<{
    hashTime: number;
    parameters: { memory: number; iterations: number; parallelism: number };
  } | null>(null);

  const runBenchmark = async () => {
    setIsBenchmarking(true);
    
    // Simulate Argon2id hashing time based on parameters
    const complexity = memorySize[0] * iterations[0] * parallelism[0];
    const baseTime = 50; // Base 50ms
    const calculatedTime = baseTime + (complexity * 0.1);
    
    // Add some realistic variance
    const variance = 0.8 + (Math.random() * 0.4); // 80-120% of calculated time
    const finalTime = Math.round(calculatedTime * variance);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, Math.min(2000, finalTime)));
    
    setLastBenchmark({
      hashTime: finalTime,
      parameters: {
        memory: memorySize[0],
        iterations: iterations[0],
        parallelism: parallelism[0]
      }
    });
    
    setIsBenchmarking(false);
  };

  const getSecurityRating = () => {
    if (!lastBenchmark) return null;
    
    const { memory, iterations } = lastBenchmark.parameters;
    const score = memory * iterations;
    
    if (score >= 150) return { level: "EXCELLENT", color: "text-status-safe" };
    if (score >= 100) return { level: "STRONG", color: "text-primary" };
    if (score >= 50) return { level: "MODERATE", color: "text-accent" };
    return { level: "WEAK", color: "text-status-warning" };
  };

  const rating = getSecurityRating();

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-mono text-muted-foreground flex items-center gap-2">
          <Cpu className="h-4 w-4" />
          HASHING BENCH
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {/* Memory Setting */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Memory (MB)</span>
              <Badge variant="outline" className="font-mono text-xs">
                {memorySize[0]}
              </Badge>
            </div>
            <Slider
              value={memorySize}
              onValueChange={setMemorySize}
              max={256}
              min={8}
              step={8}
              className="w-full"
            />
          </div>

          {/* Iterations Setting */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Iterations</span>
              <Badge variant="outline" className="font-mono text-xs">
                {iterations[0]}
              </Badge>
            </div>
            <Slider
              value={iterations}
              onValueChange={setIterations}
              max={10}
              min={1}
              step={1}
              className="w-full"
            />
          </div>

          {/* Parallelism Setting */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Parallelism</span>
              <Badge variant="outline" className="font-mono text-xs">
                {parallelism[0]}
              </Badge>
            </div>
            <Slider
              value={parallelism}
              onValueChange={setParallelism}
              max={8}
              min={1}
              step={1}
              className="w-full"
            />
          </div>
        </div>

        <Button 
          onClick={runBenchmark}
          disabled={isBenchmarking}
          className="w-full font-mono text-xs"
          size="sm"
        >
          {isBenchmarking ? "HASHING..." : "RUN BENCHMARK"}
        </Button>

        {lastBenchmark && (
          <div className="space-y-3 pt-2 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Timer className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Hash Time</span>
              </div>
              <div className="font-mono text-sm font-bold text-foreground">
                {lastBenchmark.hashTime}ms
              </div>
            </div>
            
            {rating && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Settings className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Security</span>
                </div>
                <Badge className={`font-mono text-xs ${rating.color}`}>
                  {rating.level}
                </Badge>
              </div>
            )}
            
            <div className="text-xs text-muted-foreground">
              <div>Memory: {lastBenchmark.parameters.memory}MB</div>
              <div>Iterations: {lastBenchmark.parameters.iterations}</div>
              <div>Parallelism: {lastBenchmark.parameters.parallelism}</div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};