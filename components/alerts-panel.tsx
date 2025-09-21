import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock, MapPin } from "lucide-react"

const alerts = [
  {
    id: 1,
    type: "critical",
    title: "Medical Supplies Critical",
    location: "Zone A - Flood Area",
    time: "2 min ago",
    description: "Medical supplies below 20% threshold",
  },
  {
    id: 2,
    type: "warning",
    title: "Route Blocked",
    location: "Highway 101",
    time: "5 min ago",
    description: "Primary supply route blocked by debris",
  },
  {
    id: 3,
    type: "info",
    title: "New Team Deployed",
    location: "Zone C - Cyclone Area",
    time: "12 min ago",
    description: "Emergency response team dispatched",
  },
  {
    id: 4,
    type: "warning",
    title: "Weather Update",
    location: "Region North",
    time: "18 min ago",
    description: "Heavy rainfall expected in 2 hours",
  },
]

export function AlertsPanel() {
  return (
    <Card className="h-[500px]">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5 text-primary" />
          <span>Live Alerts</span>
          <Badge className="bg-primary text-primary-foreground">5</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 max-h-[400px] overflow-y-auto">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-4 rounded-lg border-l-4 ${
              alert.type === "critical"
                ? "border-l-destructive bg-destructive/5"
                : alert.type === "warning"
                  ? "border-l-orange-500 bg-orange-900/20"
                  : "border-l-blue-500 bg-blue-900/20"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold text-sm">{alert.title}</h4>
                  <Badge
                    variant={
                      alert.type === "critical" ? "destructive" : alert.type === "warning" ? "secondary" : "outline"
                    }
                    className="text-xs"
                  >
                    {alert.type}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{alert.description}</p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{alert.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{alert.time}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="pt-4 border-t">
          <Button variant="outline" className="w-full bg-transparent" size="sm">
            View All Alerts
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
