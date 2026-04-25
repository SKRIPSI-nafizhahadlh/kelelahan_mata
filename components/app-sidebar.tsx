"use client"

import * as React from "react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { 
  DnaIcon, 
  EyeIcon, 
  BarChart3Icon, 
  ShieldCheckIcon, 
  ZapIcon, 
  Settings2Icon, 
  CircleHelpIcon, 
  SearchIcon, 
  DatabaseIcon, 
  FileChartColumnIcon, 
  FileIcon, 
  CommandIcon 
} from "lucide-react"

const data = {
  user: {
    name: "Nafizah",
    email: "nafizah@example.com",
    avatar: "/avatars/user.jpg",
  },
  navMain: [
    {
      title: "Calibration",
      url: "/dashboard/calibration",
      icon: <DnaIcon />,
    },
    {
      title: "Detection",
      url: "/dashboard/detection",
      icon: <EyeIcon />,
    },
    {
      title: "Insights",
      url: "/dashboard/insights",
      icon: <BarChart3Icon />,
    },
  ],
  navSecondary: [
    {
      title: "System Status",
      url: "#",
      icon: <ShieldCheckIcon />,
    },
    {
      title: "Settings",
      url: "#",
      icon: <Settings2Icon />,
    },
  ],
  documents: [
    {
      name: "Session Logs",
      url: "#",
      icon: <DatabaseIcon />,
    },
    {
      name: "Export Report",
      url: "#",
      icon: <FileChartColumnIcon />,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:h-auto! py-4!"
            >
              <a href="#">
                <div className="flex size-8 items-center justify-center rounded bg-primary text-primary-foreground">
                  <ZapIcon className="size-5" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="text-sm font-bold uppercase tracking-tight">Tactical Observer</span>
                  <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">Precision ID: 88-02</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <div className="px-4 pb-4">
          <button className="w-full h-9 bg-primary text-primary-foreground rounded-md text-[10px] font-bold uppercase tracking-widest transition-transform active:scale-95">
            Start Session
          </button>
        </div>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}

