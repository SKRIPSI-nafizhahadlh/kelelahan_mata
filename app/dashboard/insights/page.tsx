import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  BarChartIcon, 
  BrainIcon, 
  HistoryIcon, 
  AlertTriangleIcon,
  SearchIcon,
  ShieldAlertIcon,
  ZapIcon
} from "lucide-react"

export default function InsightsPage() {
  return (
    <div className="flex-1 p-8 space-y-10">
      {/* Page Header */}
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tighter uppercase">Technical Insights</h1>
          <p className="text-muted-foreground text-xs font-bold tracking-[0.2em]">
            SESSION ID: ALPHA-7729 // DATASET: RUN_TIME_08
          </p>
        </div>
        <div className="text-right space-y-2">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold italic">Alert Level</p>
          <div className="flex items-center gap-2 bg-yellow-500/10 px-4 py-1.5 rounded-full border border-yellow-500/20">
            <span className="h-2 w-2 rounded-full bg-yellow-500 animate-pulse"></span>
            <span className="text-yellow-600 dark:text-yellow-500 font-black tracking-widest text-[10px] uppercase">
              Moderate Fatigue Detected
            </span>
          </div>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Session Summary Card */}
        <Card className="col-span-12 lg:col-span-8 p-8 relative overflow-hidden bg-muted/10 border-none shadow-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <CardHeader className="p-0 mb-8">
            <div className="flex items-center gap-2">
              <BarChartIcon className="size-4 text-primary" />
              <CardDescription className="text-xs font-black tracking-[0.2em] uppercase">Session Summary</CardDescription>
            </div>
          </CardHeader>
          
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-1">
                <div className="text-5xl font-black text-primary tracking-tighter">42,801</div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Total Frames</p>
              </div>
              <div className="space-y-1">
                <div className="text-5xl font-black tracking-tighter">36,380</div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Open States</p>
              </div>
              <div className="space-y-1">
                <div className="text-5xl font-black text-destructive tracking-tighter uppercase">6,421</div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Closed States</p>
              </div>
            </div>

            {/* Distribution Visual */}
            <div className="mt-12 space-y-3">
              <div className="flex justify-between text-[10px] uppercase tracking-widest font-black">
                <span className="text-muted-foreground">Frame Distribution</span>
                <span className="text-primary">85% Normal Alertness</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden flex border">
                <div className="h-full bg-primary" style={{ width: '85%' }}></div>
                <div className="h-full bg-destructive" style={{ width: '15%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Methodology Card */}
        <Card className="col-span-12 lg:col-span-4 p-8 border-primary/10">
          <CardHeader className="p-0 mb-6">
            <div className="flex items-center gap-2">
                <BrainIcon className="size-4 text-primary" />
                <CardTitle className="text-xs font-black tracking-[0.2em] text-primary uppercase">Methodology</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-0 space-y-6">
            <p className="text-xs text-muted-foreground font-medium leading-relaxed uppercase tracking-wide opacity-80">
                Detection utilizes a temporal Transformer architecture focusing on EAR (Eye Aspect Ratio) persistence.
            </p>
            <div className="p-5 bg-muted/50 rounded-xl border border-dashed flex flex-col gap-3">
                <div className="flex items-end gap-3">
                    <span className="text-3xl font-black leading-none">15%</span>
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold pb-0.5">Threshold</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-snug font-medium uppercase tracking-[0.05em]">
                    Standardized threshold for alertness decline. Any micro-sleep event exceeding 400ms triggers state transition.
                </p>
            </div>
          </CardContent>
        </Card>

        {/* Status Transition Log */}
        <Card className="col-span-12 lg:col-span-7 p-8">
            <CardHeader className="p-0 mb-8 lowercase tracking-[0.2em]">
                <div className="flex items-center gap-2">
                    <HistoryIcon className="size-4 text-muted-foreground" />
                    <CardDescription className="text-xs font-black uppercase tracking-widest">Status Transition Log</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="p-0 space-y-10">
                {[
                    { time: '14:02:11', status: 'Normal', desc: 'Sustained focus, EAR stability > 0.28', color: 'bg-primary' },
                    { time: '14:48:05', status: 'Fatigue Detected', desc: 'Consecutive frame closure > 15 frame window. Attention drift logged.', color: 'bg-yellow-500' },
                    { time: '15:10:44', status: 'Normal', desc: 'Manual reset by operator. Recalibration successful.', color: 'bg-primary' },
                ].map((log, i) => (
                    <div key={i} className="flex items-start gap-8 relative group">
                        {i !== 2 && <div className="absolute left-[72px] top-4 bottom-[-40px] w-px bg-muted opacity-50"></div>}
                        <div className="w-10 text-[10px] font-mono text-muted-foreground py-0.5">{log.time}</div>
                        <div className={`mt-0.5 size-4 rounded-full border-4 border-background ring-2 ring-muted shadow-sm transition-transform group-hover:scale-125 ${log.color}`}></div>
                        <div className="flex-1 space-y-1">
                            <div className={`text-[10px] font-black uppercase tracking-widest ${log.status === 'Normal' ? 'text-primary' : 'text-yellow-600 dark:text-yellow-500'}`}>
                                Status: {log.status}
                            </div>
                            <p className="text-xs text-muted-foreground font-medium uppercase tracking-tight opacity-70 italic">{log.desc}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>

        {/* Disclaimer & Latency Profile */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            <Card className="p-8 border-destructive/10 bg-destructive/5 rounded-2xl">
                <CardHeader className="p-0 mb-4">
                    <div className="flex items-center gap-2">
                        <ShieldAlertIcon className="size-4 text-destructive" />
                        <CardTitle className="text-xs font-black uppercase tracking-widest text-destructive">Technical Disclaimer</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <p className="text-[11px] text-destructive/80 font-bold leading-relaxed uppercase tracking-tight">
                        Ocularis HUD is a <strong className="text-destructive underline decoration-dotted">non-medical decision support tool</strong>. 
                        It is designed for operational monitoring and research purposes only. 
                        Analysis results should not be used for diagnosis.
                    </p>
                </CardContent>
            </Card>

            <Card className="flex-1 p-8 flex flex-col bg-muted/20 border-none shadow-none">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-10 font-black flex items-center gap-2">
                    <ZapIcon className="size-3" /> Latency Profile
                </div>
                <div className="flex-1 flex items-end gap-1.5 h-32 w-full">
                    {[20, 35, 45, 30, 80, 25, 40, 15, 10, 95, 30, 50].map((h, i) => (
                        <div 
                            key={i} 
                            style={{ height: `${h}%` }}
                            className={`flex-1 rounded-t-sm transition-all hover:brightness-125 ${i === 9 ? 'bg-yellow-500' : 'bg-primary/40'}`}
                        ></div>
                    ))}
                </div>
                <div className="mt-4 flex justify-between">
                    <span className="text-[8px] font-mono text-muted-foreground uppercase opacity-50">T-MINUS 60M</span>
                    <span className="text-[8px] font-mono text-muted-foreground uppercase opacity-50">CURRENT</span>
                </div>
            </Card>
        </div>
      </div>

      {/* Footer References */}
      <footer className="pt-12 border-t flex flex-col md:flex-row justify-between gap-12">
        <div className="max-w-md space-y-4">
            <div className="text-[10px] font-black uppercase tracking-[0.3em]">Ocularis Advanced HUD</div>
            <p className="text-[11px] text-muted-foreground font-medium leading-relaxed uppercase">
                Proprietary eye-tracking engine leveraging <strong className="text-foreground">Spatial-Temporal Vision Transformers</strong> (ST-ViT) for real-time fatigue inference. 
                All data processing occurs on-edge for maximum security.
            </p>
        </div>
        <div className="grid grid-cols-2 gap-16">
            <div className="space-y-4 text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
                <p className="text-foreground border-b pb-1 mb-2">Academic References</p>
                <ul className="space-y-2 opacity-60">
                    <li>Vaswani et al. (2017) "Attention is All You Need"</li>
                    <li>Liu et al. (2021) "Swin Transformer"</li>
                    <li>IEEE 802.11 Standard for Fatigue</li>
                </ul>
            </div>
            <div className="space-y-4 text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
                <p className="text-foreground border-b pb-1 mb-2">Legal Protocol</p>
                <div className="space-y-2 opacity-60">
                    <p>© 2024 OCULARIS TECH GROUP</p>
                    <p>End User License Agreement</p>
                    <p>Privacy Protocol v4.2</p>
                </div>
            </div>
        </div>
      </footer>
    </div>
  )
}
