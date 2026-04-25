import { Eye, Shield, Activity, Brain } from "lucide-react"

const features = [
  {
    title: "Deteksi Presisi",
    description: "Algoritma cerdas yang mendeteksi kedipan mata dan tingkat fokus untuk mengukur kelelahan.",
    icon: Eye,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    title: "HUD Interface",
    description: "Antarmuka Heads-Up Display yang futuristik dan non-intrusif untuk kenyamanan pengguna.",
    icon: Activity,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
  },
  {
    title: "Latihan Relaksasi",
    description: "Memberikan instruksi latihan mata otomatis saat tingkat kelelahan mencapai ambang batas.",
    icon: Brain,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "Analitik Historis",
    description: "Pantau kesehatan mata Anda dari waktu ke waktu dengan laporan data yang mendalam.",
    icon: Shield,
    color: "text-indigo-400",
    bg: "bg-indigo-400/10",
  },
]

export function Features() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Fitur Utama Platform</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Dikembangkan dengan teknologi canggih untuk memastikan mata Anda tetap sehat meskipun bekerja di depan layar dalam waktu lama.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.05] hover:border-primary/20 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
