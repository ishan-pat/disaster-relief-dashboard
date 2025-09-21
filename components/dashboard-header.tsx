import { Bell, Settings, User, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function DashboardHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Disaster Relief Command</h1>
              <p className="text-sm text-muted-foreground">AI-Powered Emergency Response Dashboard</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Active Disasters Badge */}
          <div className="flex items-center space-x-2">
            <Badge variant="destructive" className="animate-pulse">
              3 Active Disasters
            </Badge>
            <Badge variant="secondary">12 Supply Chains</Badge>
          </div>

          {/* Action Buttons */}
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Alerts
            <Badge className="ml-2 bg-primary text-primary-foreground">5</Badge>
          </Button>

          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4" />
          </Button>

          <Button variant="outline" size="sm">
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}
