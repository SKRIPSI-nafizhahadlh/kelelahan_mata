import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { 
  CameraIcon, 
  RulerIcon, 
  LightbulbIcon, 
  FocusIcon, 
  InfoIcon 
} from "lucide-react"

export default function CalibrationPage() {
  return (
    <div className="max-w-6xl mx-auto p-6 lg:p-12 space-y-10">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">System Calibration</h1>
        <p className="text-muted-foreground max-w-2xl font-light">
          Konfigurasi biometrik presisi tinggi untuk deteksi kelelahan visual secara real-time. 
          Ikuti petunjuk di bawah untuk akurasi optimal.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Camera Preview */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="relative aspect-video overflow-hidden group bg-muted/20 border-dashed">
            {/* Top Overlay */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-background/60 backdrop-blur-md px-3 py-1.5 rounded-full border">
              <span className="w-2 h-2 rounded-full bg-destructive animate-pulse"></span>
              <span className="text-[10px] font-bold tracking-widest uppercase">Live Feed</span>
            </div>

            {/* HUD Elements */}
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none opacity-40">
              <div className="w-64 h-64 border border-primary/30 rounded-full flex items-center justify-center">
                <div className="w-48 h-48 border-2 border-primary/50 border-dashed rounded-full"></div>
              </div>
            </div>

            {/* Content Filler */}
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-muted-foreground/40">
              <CameraIcon className="size-16" />
              <p className="text-sm font-mono uppercase tracking-widest">Waiting for sensor input...</p>
            </div>

            {/* Bottom Overlay */}
            <div className="absolute bottom-4 right-4 z-20">
              <div className="bg-background/80 backdrop-blur-md p-4 rounded-lg border shadow-xl">
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-2 font-bold">Light Level</p>
                <div className="flex items-center gap-3">
                  <Progress value={75} className="w-32 h-1.5" />
                  <span className="text-[10px] font-bold text-primary tracking-tighter">75%</span>
                </div>
              </div>
            </div>
          </Card>

          {/* CTA Section */}
          <Card className="p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-primary bg-primary/5">
            <div className="space-y-1">
              <h3 className="text-xl font-bold uppercase tracking-tight">Siap untuk Pemantauan?</h3>
              <p className="text-muted-foreground text-sm">Interval deteksi akan berjalan selama 2 menit setiap sesi.</p>
            </div>
            <Button size="lg" className="px-10 h-14 font-black uppercase tracking-[0.15em] shadow-lg shadow-primary/20">
                Mulai Pemantauan
            </Button>
          </Card>
        </div>

        {/* Right Column: Instructions */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="bg-muted/50">
            <CardHeader className="pb-6">
              <div className="flex items-center gap-2">
                <RulerIcon className="size-4 text-primary" />
                <CardDescription className="text-xs font-bold uppercase tracking-widest">Visual Calibration</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-background p-3 rounded-lg border shadow-sm">
                  <FocusIcon className="size-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm">Ideal Distance: 40-60 cm</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Posisikan wajah Anda pada jarak lengan dari layar untuk tracking pupil yang optimal.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-background p-3 rounded-lg border shadow-sm">
                  <LightbulbIcon className="size-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm">Pencahayaan Konsisten</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Hindari sumber cahaya langsung di belakang Anda untuk mencegah interferensi sensor.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-background p-3 rounded-lg border shadow-sm">
                  <CameraIcon className="size-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm">Posisi Sejajar</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Pastikan kamera sejajar dengan level mata Anda untuk perhitungan PERCLOS yang akurat.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/10">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <InfoIcon className="size-4 text-muted-foreground" />
                <CardDescription className="text-xs font-bold uppercase tracking-widest">Methodology</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted/40 rounded-lg border border-dashed">
                <p className="text-[10px] font-black text-muted-foreground tracking-widest uppercase mb-2">Vision Transformer (ViT)</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Sistem menggunakan arsitektur deep learning Transformer untuk memproses frame video sebagai urutan patch.
                </p>
              </div>
              <div className="p-4 bg-muted/40 rounded-lg border border-dashed">
                <p className="text-[10px] font-black text-muted-foreground tracking-widest uppercase mb-2">PERCLOS Method</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Metrik standar industri "Percentage of Eye Closure" yang menghitung durasi mata tertutup lebih dari 80%.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10">
        {[
          { label: "System Status", value: "NOMINAL", color: "text-primary" },
          { label: "Latency", value: "12ms", color: "" },
          { label: "Detection Rate", value: "30 FPS", color: "" },
          { label: "AI Model", value: "ViT-L/16", color: "" },
        ].map((stat, i) => (
          <Card key={i} className="p-4 border-none bg-muted/30">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1 font-bold">{stat.label}</p>
            <p className={`text-lg font-black tracking-tight ${stat.color}`}>{stat.value}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
