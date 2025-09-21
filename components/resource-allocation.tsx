import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart3, RefreshCw, Settings } from "lucide-react"

const allocations = [
  {
    zone: "Zone A - Flood",
    priority: "critical",
    allocated: {
      medical: { amount: 120, percentage: 85 },
      food: { amount: 280, percentage: 70 },
      personnel: { amount: 15, percentage: 90 },
    },
    status: "optimized",
  },
  {
    zone: "Zone B - Wildfire",
    priority: "high",
    allocated: {
      medical: { amount: 65, percentage: 60 },
      food: { amount: 140, percentage: 55 },
      personnel: { amount: 8, percentage: 70 },
    },
    status: "pending",
  },
  {
    zone: "Zone C - Cyclone",
    priority: "medium",
    allocated: {
      medical: { amount: 40, percentage: 45 },
      food: { amount: 90, percentage: 40 },
      personnel: { amount: 5, percentage: 50 },
    },
    status: "reviewing",
  },
]

export function ResourceAllocation() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            <span>Resource Allocation</span>
          </CardTitle>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Re-optimize
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {allocations.map((allocation, index) => (
          <div key={index} className="space-y-4 p-4 border rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <h4 className="font-semibold text-sm">{allocation.zone}</h4>
                <Badge
                  variant={
                    allocation.priority === "critical"
                      ? "destructive"
                      : allocation.priority === "high"
                        ? "secondary"
                        : "outline"
                  }
                >
                  {allocation.priority}
                </Badge>
              </div>
              <Badge
                variant={
                  allocation.status === "optimized"
                    ? "default"
                    : allocation.status === "pending"
                      ? "secondary"
                      : "outline"
                }
                className="text-xs"
              >
                {allocation.status}
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm">
              {/* Medical */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Medical</span>
                  <span className="font-medium">{allocation.allocated.medical.amount}</span>
                </div>
                <Progress value={allocation.allocated.medical.percentage} className="h-2" />
                <span className="text-xs text-muted-foreground">
                  {allocation.allocated.medical.percentage}% of need
                </span>
              </div>

              {/* Food */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Food</span>
                  <span className="font-medium">{allocation.allocated.food.amount}</span>
                </div>
                <Progress value={allocation.allocated.food.percentage} className="h-2" />
                <span className="text-xs text-muted-foreground">{allocation.allocated.food.percentage}% of need</span>
              </div>

              {/* Personnel */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Personnel</span>
                  <span className="font-medium">{allocation.allocated.personnel.amount}</span>
                </div>
                <Progress value={allocation.allocated.personnel.percentage} className="h-2" />
                <span className="text-xs text-muted-foreground">
                  {allocation.allocated.personnel.percentage}% of need
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
