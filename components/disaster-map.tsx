import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Zap, Droplets, Wind } from "lucide-react"

export function DisasterMap() {
  return (
    <Card className="h-[500px]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-primary" />
            <span>Live Disaster Map</span>
          </CardTitle>
          <div className="flex space-x-2">
            <Badge variant="outline">Real-time</Badge>
            <Button variant="outline" size="sm">
              Fullscreen
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {/* Placeholder for interactive map */}
        <div className="relative h-[400px] bg-muted rounded-lg mx-6 mb-6 overflow-hidden">
          {/* Map placeholder with disaster markers */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800">
            {/* Disaster Zone Markers */}
            <div className="absolute top-20 left-32 flex items-center space-x-2">
              <div className="w-4 h-4 bg-destructive rounded-full animate-pulse"></div>
              <Badge variant="destructive" className="text-xs">
                <Droplets className="h-3 w-3 mr-1" />
                Flood Zone A
              </Badge>
            </div>

            <div className="absolute top-40 right-24 flex items-center space-x-2">
              <div className="w-4 h-4 bg-orange-500 rounded-full animate-pulse"></div>
              <Badge className="bg-orange-500 text-white text-xs">
                <Zap className="h-3 w-3 mr-1" />
                Wildfire B
              </Badge>
            </div>

            <div className="absolute bottom-32 left-20 flex items-center space-x-2">
              <div className="w-4 h-4 bg-purple-500 rounded-full animate-pulse"></div>
              <Badge className="bg-purple-500 text-white text-xs">
                <Wind className="h-3 w-3 mr-1" />
                Cyclone C
              </Badge>
            </div>

            {/* Supply Route Lines */}
            <svg className="absolute inset-0 w-full h-full">
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#be123c" />
                </marker>
              </defs>
              <path
                d="M 50 350 Q 200 200 350 100"
                stroke="#be123c"
                strokeWidth="3"
                fill="none"
                strokeDasharray="5,5"
                markerEnd="url(#arrowhead)"
              >
                <animate attributeName="stroke-dashoffset" values="0;-10" dur="1s" repeatCount="indefinite" />
              </path>
            </svg>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm p-3 rounded-lg shadow-lg border">
              <h4 className="font-semibold text-xs mb-2">Legend</h4>
              <div className="space-y-1 text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-destructive rounded-full"></div>
                  <span>High Risk Zone</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span>Medium Risk Zone</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Supply Route</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
