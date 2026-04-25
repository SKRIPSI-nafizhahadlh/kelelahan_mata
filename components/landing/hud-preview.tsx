import { Crosshair, Target, Scan, Zap } from "lucide-react"

export function HudPreview() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-transparent to-primary/5">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono text-primary uppercase tracking-tighter">
              <Zap className="w-3 h-3 fill-primary" /> System Architecture
            </div>
            <h2 className="text-4xl font-bold leading-tight">
              Antarmuka Taktis untuk <br />
              <span className="text-primary italic">Fokus Maksimal</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ocularis HUD dirancang untuk meminimalkan gangguan. Elemen visual hanya muncul saat sistem mendeteksi tanda-tanda kelelahan, memastikan Anda tetap fokus pada pekerjaan utama Anda.
            </p>

            <ul className="space-y-4">
              {[
                { icon: Target, text: "Penjejakan Pupil Real-time" },
                { icon: Scan, text: "Analisis Frekuensi Kedipan" },
                { icon: Crosshair, text: "Kalibrasi Otomatis" },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium border-l-2 border-primary/30 pl-4 py-1">
                  <item.icon className="w-4 h-4 text-primary" />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 relative w-full aspect-square max-w-md">
            {/* Animated HUD Circles */}
            <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-4 border border-dashed border-primary/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-10 border-2 border-primary/30 rounded-full border-t-transparent border-b-transparent animate-[spin_10s_ease-in-out_infinite]" />
            
            {/* Reticle UI */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-64 h-64 border border-white/5 rounded-full flex items-center justify-center backdrop-blur-sm bg-primary/5">
                <div className="w-48 h-48 border border-primary/20 rounded-full animate-pulse" />
                <div className="absolute top-0 w-1 h-8 bg-primary/50" />
                <div className="absolute bottom-0 w-1 h-8 bg-primary/50" />
                <div className="absolute left-0 w-8 h-1 bg-primary/50" />
                <div className="absolute right-0 w-8 h-1 bg-primary/50" />
                
                <div className="text-center font-mono text-[10px] text-primary/80 uppercase tracking-[0.2em] animate-pulse">
                  Scanning...<br />
                  <span className="text-xl font-bold tracking-normal">98%</span>
                </div>

                {/* Corner Accents */}
                <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-primary" />
                <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-primary" />
                <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-primary" />
                <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-primary" />
              </div>
            </div>

            {/* Floating Data Labels */}
            <div className="absolute top-0 right-0 p-4 border border-white/10 bg-black/40 backdrop-blur-md rounded-lg font-mono text-[10px]">
              <div className="text-primary mb-1">FPS: 60.0</div>
              <div className="text-white/50">LATENCY: 12ms</div>
            </div>
            
            <div className="absolute bottom-4 left-0 p-4 border border-white/10 bg-black/40 backdrop-blur-md rounded-lg font-mono text-[10px]">
              <div className="text-red-400 mb-1">FATIGUE LVL: CRITICAL</div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="w-4/5 h-full bg-red-400 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
