"use client"

import {
  Map,
  Brain,
  Package,
  AlertCircle,
  BarChart3,
  Truck,
  Users,
  Settings,
  Hospital,
  Video,
  Cpu,
  Shield,
  MessageSquare,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const sidebarItems = [
  { icon: Map, label: "Disaster Map" },
  { icon: Brain, label: "AI Predictions" },
  { icon: Package, label: "Supply Chain" },
  { icon: AlertCircle, label: "Alerts" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Truck, label: "Logistics" },
  { icon: Hospital, label: "Hospital Portal" },
  { icon: Video, label: "Telemedicine" },
  { icon: MessageSquare, label: "AI Chatbot" },
  { icon: Cpu, label: "Digital Twin" },
  { icon: Shield, label: "Blockchain" },
  { icon: Users, label: "Teams" },
  { icon: Settings, label: "Settings" },
]

interface DashboardSidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function DashboardSidebar({ activeTab, onTabChange }: DashboardSidebarProps) {
  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-4">
        <nav className="space-y-2">
          {sidebarItems.map((item) => (
            <Button
              key={item.label}
              variant={activeTab === item.label ? "default" : "ghost"}
              className={cn(
                "w-full justify-start",
                activeTab === item.label && "bg-sidebar-primary text-sidebar-primary-foreground",
              )}
              onClick={() => onTabChange(item.label)}
            >
              <item.icon className="h-4 w-4 mr-3" />
              {item.label}
            </Button>
          ))}
        </nav>

        {/* Quick Stats */}
        <div className="mt-8 p-4 bg-card rounded-lg">
          <h3 className="font-semibold text-sm text-card-foreground mb-3">Quick Stats</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Active Zones</span>
              <span className="font-medium text-primary">15</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Relief Kits</span>
              <span className="font-medium">2,847</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Teams Deployed</span>
              <span className="font-medium">8</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
