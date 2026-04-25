import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { DataTable } from "@/components/data-table"
import { SectionCards } from "@/components/section-cards"
import data from "./data.json"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CameraIcon, AlertTriangleIcon } from "lucide-react"

export default function Page() {
  return (
    <div className="@container/main flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6 overflow-hidden">
      <div className="grid grid-cols-12 gap-6 h-full">
        {/* Left Section: Video Feed */}
        <section className="col-span-12 lg:col-span-8 flex flex-col gap-4 h-full">
          <Card className="relative flex-1 bg-muted/20 border-dashed overflow-hidden flex flex-col min-h-[400px]">
            <CardHeader className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/60 to-transparent p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="destructive" className="animate-pulse">LIVE</Badge>
                  <span className="text-xs font-mono text-white opacity-80 uppercase tracking-widest">Subject_01: Monitoring</span>
                </div>
                <div className="text-[10px] font-mono text-white/60">1920x1080 @ 60FPS // LATENCY: 12ms</div>
              </div>
            </CardHeader>
            
            <CardContent className="flex-1 flex items-center justify-center p-0 relative">
              {/* Simulated HUD Reticle */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-64 h-64 border border-primary/20 rounded-full flex items-center justify-center">
                  <div className="w-48 h-48 border border-primary/40 rounded-full border-dashed"></div>
                  <div className="absolute h-px w-8 bg-primary/60 left-0"></div>
                  <div className="absolute h-px w-8 bg-primary/60 right-0"></div>
                  <div className="absolute w-px h-8 bg-primary/60 top-0"></div>
                  <div className="absolute w-px h-8 bg-primary/60 bottom-0"></div>
                </div>
              </div>
              
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <CameraIcon className="size-12 opacity-20" />
                <p className="text-sm font-mono uppercase tracking-widest opacity-40">Connecting to optical sensor...</p>
              </div>
            </CardContent>

            <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur px-6 py-3 flex items-center justify-between border-t border-white/10">
               <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Left Eye:</span>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[10px]">OPEN</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Right Eye:</span>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[10px]">OPEN</Badge>
                  </div>
               </div>
               <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary"></div>
                  <span className="text-[10px] font-mono text-primary uppercase">Optimal Lighting</span>
               </div>
            </div>
          </Card>

          {/* Alert Area */}
          <Card className="bg-primary/5 border-primary/20 flex flex-row items-center justify-between p-4 px-6 border-l-4">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/10 rounded-full">
                <AlertTriangleIcon className="size-4 text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider">No signs of fatigue</h4>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Last blink registered 0.4s ago</p>
              </div>
            </div>
          </Card>
        </section>


        {/* Right Section: Analysis */}
        <section className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <Card className="border-l-4 border-l-primary">
            <CardHeader className="pb-2">
              <CardDescription className="text-[10px] font-bold uppercase tracking-[0.2em]">Status Level</CardDescription>
              <CardTitle className="text-4xl font-black uppercase tracking-tight">Normal</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground uppercase tracking-wider leading-relaxed">
                The observer is currently operating within optimal parameters. No intervention required.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex justify-between items-end">
                <div>
                  <CardDescription className="text-[10px] font-bold uppercase tracking-[0.2em]">Fatigue Metric</CardDescription>
                  <CardTitle className="text-5xl font-black text-primary">08.2%</CardTitle>
                </div>
                <div className="text-right">
                  <CardDescription className="text-[10px] font-bold uppercase tracking-[0.2em]">PERCLOS</CardDescription>
                  <p className="text-xs font-bold">Target: &lt; 15%</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Progress value={8.2} className="h-2" />
                <div className="flex justify-between">
                  <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Safe</span>
                  <span className="text-[9px] font-bold text-destructive uppercase tracking-widest">Alert Threshold</span>
                </div>
              </div>
              
              <div className="pt-8 space-y-4">
                <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground border-b pb-2">Recent Logs</h5>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    <span className="text-[10px] uppercase tracking-widest">09:41:22 - Eye tracking re-synchronized</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    <span className="text-[10px] uppercase tracking-widest">09:40:55 - Blink frequency normalized</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                    <span className="text-[10px] uppercase tracking-widest text-yellow-500/80">09:40:12 - Minor gaze deviation detected</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}

