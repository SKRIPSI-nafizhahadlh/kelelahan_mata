import { Hero } from "./landing/hero"
import { Features } from "./landing/features"
import { HudPreview } from "./landing/hud-preview"
import { Footer } from "./landing/footer"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/30">
      {/* Navbar */}
      <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-background/60 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
            <div className="relative h-8 w-8 overflow-hidden rounded-lg brightness-0 invert opacity-90">
              <Image src="/logo-ocularis.png" alt="Ocularis Logo" fill className="object-contain" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Ocularis <span className="text-primary">HUD</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <Link href="#features" className="transition-colors hover:text-primary">Fitur</Link>
            <Link href="#how-it-works" className="transition-colors hover:text-primary">Cara Kerja</Link>
            <Link href="#research" className="transition-colors hover:text-primary">Riset</Link>
            <Link href="/dashboard" className="transition-colors hover:text-primary">Dashboard</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden text-sm sm:flex">Login</Button>
            <Button size="sm" className="px-5 font-semibold" asChild>
              <Link href="/dashboard">Mulai</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <div id="features">
          <Features />
        </div>
        <div id="how-it-works">
          <HudPreview />
        </div>
        
        {/* Research Section Mini */}
        <section id="research" className="py-24 px-6 border-y border-white/5 bg-white/[0.01]">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-6">Metodologi Kedokteran Masa Depan</h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed italic">
              "Penggunaan Computer Vision dalam mendeteksi kelelahan mata bukan hanya tentang teknologi, 
              tapi tentang bagaimana kita beradaptasi dengan era digital secara sehat."
            </p>
            <div className="inline-flex items-center gap-4 p-4 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">N</div>
              <div className="text-left">
                <div className="font-semibold text-sm">Nafizah</div>
                <div className="text-xs text-muted-foreground">Peneliti Utama & Pengembang</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
