import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { BellIcon, SettingsIcon } from "lucide-react"

export function SiteHeader() {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex w-full items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mx-2 data-[orientation=vertical]:h-4"
          />
          <h1 className="text-lg font-black tracking-[0.2em] uppercase">OCULARIS HUD</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 mr-2">
            <Button variant="ghost" size="icon" className="size-8">
              <BellIcon className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" className="size-8">
              <SettingsIcon className="size-4" />
            </Button>
          </div>
          <Button variant="destructive" size="sm" className="h-8 font-bold uppercase tracking-widest text-[10px]">
            Emergency Stop
          </Button>
        </div>
      </div>
    </header>
  )
}

