import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-6 pt-20">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute bottom-1/4 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="container relative z-10 mx-auto max-w-6xl text-center">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both">
          <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            <span className="text-xs font-medium tracking-wider uppercase text-primary/80">Project Ocularis HUD System</span>
          </div>

          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-7xl">
            Monitor Kelelahan Mata <br />
            <span className="bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Secara Real-Time
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Sistem monitoring kesehatan mata berbasis HUD (Heads-Up Display) untuk mendeteksi kelelahan mata 
            dan memberikan rekomendasi latihan relaksasi secara cerdas.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="h-12 gap-2 px-8 text-base font-semibold" asChild>
              <Link href="/dashboard">
                Mulai Monitoring <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 text-base font-semibold backdrop-blur-sm">
              Pelajari Riset
            </Button>
          </div>
        </div>

        <div className="mt-20 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 fill-mode-both">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-2 shadow-2xl backdrop-blur-3xl">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-20" />
            <div className="relative aspect-video overflow-hidden rounded-xl border border-white/5">
              <Image
                src="/hero-hud.png"
                alt="Ocularis HUD Interface"
                fill
                className="object-cover opacity-80 transition-transform duration-700 hover:scale-105"
                priority
              />
              {/* Scanline Effect */}
              <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_2px,3px_100%]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
