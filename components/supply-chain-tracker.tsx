import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Package, Truck, MapPin, Clock, QrCode } from "lucide-react"

const supplyChains = [
  {
    id: "SC-001",
    type: "Medical Supplies",
    origin: "Central Warehouse",
    destination: "Zone A - Flood Area",
    status: "in-transit",
    progress: 75,
    eta: "45 min",
    items: 120,
    blockchain: "verified",
  },
  {
    id: "SC-002",
    type: "Food Packages",
    origin: "Regional Hub",
    destination: "Zone B - Wildfire Area",
    status: "loading",
    progress: 25,
    eta: "2 hours",
    items: 280,
    blockchain: "verified",
  },
  {
    id: "SC-003",
    type: "Emergency Kits",
    origin: "Mobile Unit Alpha",
    destination: "Zone C - Cyclone Area",
    status: "delivered",
    progress: 100,
    eta: "Completed",
    items: 95,
    blockchain: "verified",
  },
]

export function SupplyChainTracker() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Package className="h-5 w-5 text-primary" />
            <span>Blockchain-Verified Supply Chains</span>
            <Badge variant="outline">Real-time Tracking</Badge>
          </CardTitle>
          <Button variant="outline" size="sm">
            <QrCode className="h-4 w-4 mr-2" />
            Scan QR Code
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {supplyChains.map((chain) => (
            <div key={chain.id} className="p-4 border rounded-lg space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <Truck className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-sm">{chain.id}</span>
                  </div>
                  <Badge variant="outline">{chain.type}</Badge>
                  <Badge
                    variant={
                      chain.status === "delivered" ? "default" : chain.status === "in-transit" ? "secondary" : "outline"
                    }
                  >
                    {chain.status}
                  </Badge>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs bg-green-900/20 text-green-400 border-green-500/30">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                    {chain.blockchain}
                  </Badge>
                </div>
              </div>

              {/* Route */}
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">From:</span>
                  <span className="font-medium">{chain.origin}</span>
                </div>
                <div className="text-muted-foreground">→</div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">To:</span>
                  <span className="font-medium">{chain.destination}</span>
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <div className="flex items-center space-x-4">
                    <span className="font-medium">{chain.items} items</span>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-muted-foreground">ETA: {chain.eta}</span>
                    </div>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      chain.status === "delivered"
                        ? "bg-green-500"
                        : chain.status === "in-transit"
                          ? "bg-primary"
                          : "bg-orange-500"
                    }`}
                    style={{ width: `${chain.progress}%` }}
                  ></div>
                </div>
                <div className="text-xs text-muted-foreground">{chain.progress}% Complete</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
