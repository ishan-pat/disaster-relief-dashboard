"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Cpu,
  Play,
  Pause,
  RotateCcw,
  TrendingUp,
  AlertTriangle,
  Users,
  Truck,
  Hospital,
  Zap,
  Globe,
  BarChart3,
  Settings,
} from "lucide-react"

interface SimulationParameters {
  disasterSeverity: number
  populationDensity: number
  resourceAvailability: number
  weatherConditions: number
  infrastructureDamage: number
  responseTime: number
}

interface SimulationResults {
  affectedPopulation: number
  resourcesNeeded: number
  estimatedCasualties: number
  responseEfficiency: number
  costEstimate: number
  timeToRecovery: number
}

export function DigitalTwin() {
  const [isSimulating, setIsSimulating] = useState(false)
  const [simulationProgress, setSimulationProgress] = useState(0)
  const [selectedScenario, setSelectedScenario] = useState("earthquake")

  const [parameters, setParameters] = useState<SimulationParameters>({
    disasterSeverity: 70,
    populationDensity: 60,
    resourceAvailability: 80,
    weatherConditions: 50,
    infrastructureDamage: 65,
    responseTime: 75,
  })

  const [results, setResults] = useState<SimulationResults>({
    affectedPopulation: 125000,
    resourcesNeeded: 2500,
    estimatedCasualties: 450,
    responseEfficiency: 78,
    costEstimate: 15.2,
    timeToRecovery: 180,
  })

  const scenarios = [
    {
      id: "earthquake",
      name: "Earthquake Response",
      description: "7.2 magnitude earthquake in urban area",
      icon: "🏢",
      severity: "High",
    },
    {
      id: "typhoon",
      name: "Typhoon Evacuation",
      description: "Category 4 typhoon approaching coastal region",
      icon: "🌪️",
      severity: "Critical",
    },
    {
      id: "flood",
      name: "Flash Flood",
      description: "Severe flooding in river basin communities",
      icon: "🌊",
      severity: "Medium",
    },
    {
      id: "pandemic",
      name: "Health Emergency",
      description: "Infectious disease outbreak containment",
      icon: "🦠",
      severity: "High",
    },
  ]

  const runSimulation = () => {
    setIsSimulating(true)
    setSimulationProgress(0)

    // Simulate progress
    const interval = setInterval(() => {
      setSimulationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsSimulating(false)
          // Update results based on parameters
          updateResults()
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const updateResults = () => {
    // Simulate result calculation based on parameters
    const severity = parameters.disasterSeverity / 100
    const density = parameters.populationDensity / 100
    const resources = parameters.resourceAvailability / 100
    const response = parameters.responseTime / 100

    setResults({
      affectedPopulation: Math.round(100000 + severity * density * 150000),
      resourcesNeeded: Math.round(1000 + severity * 3000),
      estimatedCasualties: Math.round(100 + severity * (1 - resources) * (1 - response) * 800),
      responseEfficiency: Math.round(50 + resources * response * 45),
      costEstimate: Math.round((5 + severity * 20) * 10) / 10,
      timeToRecovery: Math.round(30 + severity * (1 - resources) * 300),
    })
  }

  const resetSimulation = () => {
    setParameters({
      disasterSeverity: 70,
      populationDensity: 60,
      resourceAvailability: 80,
      weatherConditions: 50,
      infrastructureDamage: 65,
      responseTime: 75,
    })
    setSimulationProgress(0)
    updateResults()
  }

  const currentScenario = scenarios.find((s) => s.id === selectedScenario) || scenarios[0]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Digital Twin Simulation</h1>
          <p className="text-muted-foreground">AI-powered "what-if" modeling for disaster response planning</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="default" className="flex items-center gap-1">
            <Cpu className="h-3 w-3" />
            AI Engine Active
          </Badge>
          <Badge variant={isSimulating ? "secondary" : "outline"} className="flex items-center gap-1">
            <Zap className="h-3 w-3" />
            {isSimulating ? "Simulating" : "Ready"}
          </Badge>
        </div>
      </div>

      {/* Scenario Selection */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {scenarios.map((scenario) => (
          <Card
            key={scenario.id}
            className={`cursor-pointer transition-all ${selectedScenario === scenario.id ? "ring-2 ring-primary" : ""}`}
            onClick={() => setSelectedScenario(scenario.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl">{scenario.icon}</span>
                <Badge
                  variant={
                    scenario.severity === "Critical"
                      ? "destructive"
                      : scenario.severity === "High"
                        ? "secondary"
                        : "outline"
                  }
                >
                  {scenario.severity}
                </Badge>
              </div>
              <CardTitle className="text-lg">{scenario.name}</CardTitle>
              <CardDescription className="text-sm">{scenario.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="simulation" className="space-y-4">
        <TabsList>
          <TabsTrigger value="simulation">Simulation Control</TabsTrigger>
          <TabsTrigger value="results">Results Analysis</TabsTrigger>
          <TabsTrigger value="scenarios">Scenario Library</TabsTrigger>
          <TabsTrigger value="history">Simulation History</TabsTrigger>
        </TabsList>

        <TabsContent value="simulation" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Parameter Controls */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Simulation Parameters
                  </CardTitle>
                  <CardDescription>Adjust scenario variables to model different conditions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <label className="text-sm font-medium">Disaster Severity</label>
                        <span className="text-sm text-muted-foreground">{parameters.disasterSeverity}%</span>
                      </div>
                      <Slider
                        value={[parameters.disasterSeverity]}
                        onValueChange={(value) => setParameters({ ...parameters, disasterSeverity: value[0] })}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <label className="text-sm font-medium">Population Density</label>
                        <span className="text-sm text-muted-foreground">{parameters.populationDensity}%</span>
                      </div>
                      <Slider
                        value={[parameters.populationDensity]}
                        onValueChange={(value) => setParameters({ ...parameters, populationDensity: value[0] })}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <label className="text-sm font-medium">Resource Availability</label>
                        <span className="text-sm text-muted-foreground">{parameters.resourceAvailability}%</span>
                      </div>
                      <Slider
                        value={[parameters.resourceAvailability]}
                        onValueChange={(value) => setParameters({ ...parameters, resourceAvailability: value[0] })}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <label className="text-sm font-medium">Weather Conditions</label>
                        <span className="text-sm text-muted-foreground">{parameters.weatherConditions}%</span>
                      </div>
                      <Slider
                        value={[parameters.weatherConditions]}
                        onValueChange={(value) => setParameters({ ...parameters, weatherConditions: value[0] })}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <label className="text-sm font-medium">Infrastructure Damage</label>
                        <span className="text-sm text-muted-foreground">{parameters.infrastructureDamage}%</span>
                      </div>
                      <Slider
                        value={[parameters.infrastructureDamage]}
                        onValueChange={(value) => setParameters({ ...parameters, infrastructureDamage: value[0] })}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <label className="text-sm font-medium">Response Time Efficiency</label>
                        <span className="text-sm text-muted-foreground">{parameters.responseTime}%</span>
                      </div>
                      <Slider
                        value={[parameters.responseTime]}
                        onValueChange={(value) => setParameters({ ...parameters, responseTime: value[0] })}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button onClick={runSimulation} disabled={isSimulating} className="flex-1">
                      {isSimulating ? (
                        <>
                          <Pause className="h-4 w-4 mr-2" />
                          Simulating...
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Run Simulation
                        </>
                      )}
                    </Button>
                    <Button onClick={resetSimulation} variant="outline">
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Reset
                    </Button>
                  </div>

                  {isSimulating && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Simulation Progress</span>
                        <span>{simulationProgress}%</span>
                      </div>
                      <Progress value={simulationProgress} className="w-full" />
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Real-time Results */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Live Results
                  </CardTitle>
                  <CardDescription>Real-time simulation outcomes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Affected Population</span>
                      </div>
                      <span className="font-medium">{results.affectedPopulation.toLocaleString()}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Truck className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Resources Needed</span>
                      </div>
                      <span className="font-medium">{results.resourcesNeeded.toLocaleString()}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                        <span className="text-sm">Est. Casualties</span>
                      </div>
                      <span className="font-medium text-destructive">{results.estimatedCasualties}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Response Efficiency</span>
                      </div>
                      <span className="font-medium text-green-600">{results.responseEfficiency}%</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Cost Estimate</span>
                      </div>
                      <span className="font-medium">${results.costEstimate}M</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Hospital className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Recovery Time</span>
                      </div>
                      <span className="font-medium">{results.timeToRecovery} days</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Overall Risk Level</span>
                        <Badge
                          variant={
                            results.estimatedCasualties > 300
                              ? "destructive"
                              : results.estimatedCasualties > 150
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {results.estimatedCasualties > 300
                            ? "High"
                            : results.estimatedCasualties > 150
                              ? "Medium"
                              : "Low"}
                        </Badge>
                      </div>
                      <Progress value={Math.min((results.estimatedCasualties / 500) * 100, 100)} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="results" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Impact Analysis</CardTitle>
                <CardDescription>Detailed breakdown of simulation results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-destructive/10 rounded-lg">
                      <div className="text-2xl font-bold text-destructive">{results.estimatedCasualties}</div>
                      <div className="text-xs text-muted-foreground">Estimated Casualties</div>
                    </div>
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <div className="text-2xl font-bold text-primary">
                        {results.affectedPopulation.toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground">People Affected</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Critical Infrastructure</span>
                      <span>{Math.round(parameters.infrastructureDamage * 0.8)}% damaged</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Emergency Services</span>
                      <span>{results.responseEfficiency}% operational</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Supply Chain Impact</span>
                      <span>{Math.round((100 - parameters.resourceAvailability) * 0.9)}% disrupted</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resource Requirements</CardTitle>
                <CardDescription>Projected resource allocation needs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Emergency Personnel</span>
                      <span className="font-medium">{Math.round(results.resourcesNeeded * 0.3)}</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Medical Supplies</span>
                      <span className="font-medium">{Math.round(results.resourcesNeeded * 0.4)} units</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Shelter Capacity</span>
                      <span className="font-medium">{Math.round(results.affectedPopulation * 0.2)} beds</span>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Transportation</span>
                      <span className="font-medium">{Math.round(results.resourcesNeeded * 0.15)} vehicles</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scenario Library</CardTitle>
              <CardDescription>Pre-configured disaster scenarios for rapid modeling</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {scenarios.map((scenario) => (
                  <div key={scenario.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{scenario.icon}</span>
                        <div>
                          <h4 className="font-medium">{scenario.name}</h4>
                          <p className="text-sm text-muted-foreground">{scenario.description}</p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          scenario.severity === "Critical"
                            ? "destructive"
                            : scenario.severity === "High"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {scenario.severity}
                      </Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant={selectedScenario === scenario.id ? "default" : "outline"}
                        onClick={() => setSelectedScenario(scenario.id)}
                      >
                        {selectedScenario === scenario.id ? "Selected" : "Select"}
                      </Button>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Simulation History</CardTitle>
              <CardDescription>Previous simulation runs and their outcomes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    id: "SIM001",
                    scenario: "Earthquake Response",
                    timestamp: "2 hours ago",
                    casualties: 450,
                    efficiency: 78,
                    status: "Completed",
                  },
                  {
                    id: "SIM002",
                    scenario: "Typhoon Evacuation",
                    timestamp: "5 hours ago",
                    casualties: 120,
                    efficiency: 89,
                    status: "Completed",
                  },
                  {
                    id: "SIM003",
                    scenario: "Flash Flood",
                    timestamp: "1 day ago",
                    casualties: 85,
                    efficiency: 92,
                    status: "Completed",
                  },
                ].map((sim) => (
                  <div key={sim.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <span className="font-medium">{sim.id}</span>
                      <div>
                        <div className="font-medium text-sm">{sim.scenario}</div>
                        <div className="text-xs text-muted-foreground">{sim.timestamp}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-sm">
                        <div>Casualties: {sim.casualties}</div>
                        <div className="text-muted-foreground">Efficiency: {sim.efficiency}%</div>
                      </div>
                      <Badge variant="outline">{sim.status}</Badge>
                      <Button size="sm" variant="outline">
                        View Report
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
