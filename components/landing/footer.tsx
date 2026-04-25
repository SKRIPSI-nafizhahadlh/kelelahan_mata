import Image from "next/image"
import Link from "next/link"
import { Code, Send, Globe, Copyright } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-black/20">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 relative overflow-hidden rounded-lg brightness-0 invert opacity-80">
                <Image src="/logo-ocularis.png" alt="Ocularis Logo" fill className="object-contain" />
              </div>
              <span className="text-xl font-bold tracking-tight">Ocularis <span className="text-primary">HUD</span></span>
            </div>
            <p className="text-muted-foreground max-w-xs mb-8">
              Pusat riset dan pengembangan teknologi monitoring kesehatan mata untuk masa depan produktivitas digital.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-colors">
                <Code className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-colors">
                <Send className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-6">Navigasi</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/dashboard" className="underline-offset-4 hover:underline hover:text-primary transition-colors">Dashboard</Link></li>
              <li><Link href="#" className="underline-offset-4 hover:underline hover:text-primary transition-colors">Riset & Jurnal</Link></li>
              <li><Link href="#" className="underline-offset-4 hover:underline hover:text-primary transition-colors">Latihan Mata</Link></li>
              <li><Link href="#" className="underline-offset-4 hover:underline hover:text-primary transition-colors">Dokumentasi</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6">Dukungan</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="#" className="underline-offset-4 hover:underline hover:text-primary transition-colors">Pusat Bantuan</Link></li>
              <li><Link href="#" className="underline-offset-4 hover:underline hover:text-primary transition-colors">Keamanan Data</Link></li>
              <li><Link href="#" className="underline-offset-4 hover:underline hover:text-primary transition-colors">Kebijakan Privasi</Link></li>
              <li><Link href="#" className="underline-offset-4 hover:underline hover:text-primary transition-colors">Kontak</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Copyright className="w-3 h-3" /> 2026 Ocularis HUD System. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Dirancang oleh Nafizah untuk SKRIPSI</span>
            <div className="flex items-center gap-1 border-l border-white/10 pl-6">
              Status Sistem: <span className="flex h-2 w-2 rounded-full bg-green-500"></span> <span className="text-green-500 font-medium">Optimal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
