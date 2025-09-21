import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, TrendingUp } from "lucide-react"

const predictions = [
  {
    zone: "Zone A - Flood Area",
    demand: {
      medical: { current: 85, predicted: 120, trend: "up" },
      food: { current: 200, predicted: 280, trend: "up" },
      shelter: { current: 150, predicted: 180, trend: "up" },
    },
    confidence: 92,
  },
  {
    zone: "Zone B - Wildfire Area",
    demand: {
      medical: { current: 45, predicted: 65, trend: "up" },
      food: { current: 120, predicted: 140, trend: "up" },
      shelter: { current: 80, predicted: 95, trend: "up" },
    },
    confidence: 88,
  },
]

export function PredictionEngine() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Brain className="h-5 w-5 text-primary" />
          <span>AI Demand Predictions</span>
          <Badge variant="outline">Next 6 Hours</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {predictions.map((prediction, index) => (
          <div key={index} className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-sm">{prediction.zone}</h4>
              <Badge variant="secondary" className="text-xs">
                {prediction.confidence}% Confidence
              </Badge>
            </div>

            <div className="space-y-3">
              {/* Medical Supplies */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>Medical Supplies</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-muted-foreground">
                      {prediction.demand.medical.current} → {prediction.demand.medical.predicted}
                    </span>
                    <TrendingUp className="h-3 w-3 text-red-500" />
                  </div>
                </div>
                <Progress value={(prediction.demand.medical.predicted / 150) * 100} className="h-2" />
              </div>

              {/* Food Supplies */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span>Food Supplies</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-muted-foreground">
                      {prediction.demand.food.current} → {prediction.demand.food.predicted}
                    </span>
                    <TrendingUp className="h-3 w-3 text-orange-500" />
                  </div>
                </div>
                <Progress value={(prediction.demand.food.predicted / 300) * 100} className="h-2" />
              </div>

              {/* Shelter */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span>Shelter Capacity</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-muted-foreground">
                      {prediction.demand.shelter.current} → {prediction.demand.shelter.predicted}
                    </span>
                    <TrendingUp className="h-3 w-3 text-blue-500" />
                  </div>
                </div>
                <Progress value={(prediction.demand.shelter.predicted / 200) * 100} className="h-2" />
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
