"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Truck,
  MapPin,
  Clock,
  Package,
  Fuel,
  Thermometer,
  Wifi,
  WifiOff,
  Bone as Drone,
  AlertTriangle,
  Battery,
  Navigation,
  Users,
} from "lucide-react"

export function Logistics() {
  const [selectedVehicle, setSelectedVehicle] = useState("V001")

  const vehicles = [
    {
      id: "V001",
      type: "Truck",
      driver: "Maria Santos",
      location: "Manila, Philippines",
      coordinates: { lat: 14.5995, lng: 120.9842 },
      status: "En Route",
      cargo: "Medical Supplies",
      eta: "2h 15m",
      fuel: 78,
      temperature: "2-8°C",
      humidity: "45%",
      batteryLevel: 89,
      connectivity: "Online",
      coldChain: true,
      alerts: 0,
    },
    {
      id: "V002",
      type: "Helicopter",
      pilot: "Juan Rodriguez",
      location: "Cebu, Philippines",
      coordinates: { lat: 10.3157, lng: 123.8854 },
      status: "Loading",
      cargo: "Food Packages",
      eta: "45m",
      fuel: 92,
      temperature: "Ambient",
      humidity: "52%",
      batteryLevel: 95,
      connectivity: "Online",
      coldChain: false,
      alerts: 1,
    },
    {
      id: "D001",
      type: "Drone",
      operator: "Auto-Pilot",
      location: "Tacloban, Philippines",
      coordinates: { lat: 11.2421, lng: 125.0066 },
      status: "Delivering",
      cargo: "Emergency Medicine",
      eta: "12m",
      fuel: 45,
      temperature: "15-25°C",
      humidity: "38%",
      batteryLevel: 67,
      connectivity: "Weak Signal",
      coldChain: true,
      alerts: 2,
    },
    {
      id: "V004",
      type: "Truck",
      driver: "Carlos Mendoza",
      location: "Davao, Philippines",
      coordinates: { lat: 7.1907, lng: 125.4553 },
      status: "Standby",
      cargo: "Emergency Kits",
      eta: "Ready",
      fuel: 100,
      temperature: "Ambient",
      humidity: "48%",
      batteryLevel: 100,
      connectivity: "Offline",
      coldChain: false,
      alerts: 1,
    },
  ]

  const routes = [
    {
      id: "R001",
      from: "Manila Hub",
      to: "Disaster Zone A",
      distance: "245 km",
      duration: "3h 20m",
      status: "Active",
      priority: "High",
      weatherCondition: "Clear",
      roadCondition: "Good",
    },
    {
      id: "R002",
      from: "Cebu Hub",
      to: "Disaster Zone B",
      distance: "180 km",
      duration: "2h 45m",
      status: "Planned",
      priority: "Medium",
      weatherCondition: "Light Rain",
      roadCondition: "Fair",
    },
    {
      id: "R003",
      from: "Davao Hub",
      to: "Disaster Zone C",
      distance: "320 km",
      duration: "4h 10m",
      status: "Completed",
      priority: "Low",
      weatherCondition: "Cloudy",
      roadCondition: "Excellent",
    },
  ]

  const volunteers = [
    {
      id: "VOL001",
      name: "Ana Reyes",
      role: "Driver",
      location: "Manila Hub",
      status: "Available",
      experience: "Expert",
      rating: 4.9,
    },
    {
      id: "VOL002",
      name: "Miguel Torres",
      role: "Drone Operator",
      location: "Cebu Hub",
      status: "On Mission",
      experience: "Advanced",
      rating: 4.7,
    },
    {
      id: "VOL003",
      name: "Sofia Cruz",
      role: "Logistics Coordinator",
      location: "Davao Hub",
      status: "Available",
      experience: "Expert",
      rating: 4.8,
    },
  ]

  const currentVehicle = vehicles.find((v) => v.id === selectedVehicle) || vehicles[0]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Advanced Logistics Management</h1>
          <p className="text-muted-foreground">IoT-enabled fleet tracking with cold-chain monitoring</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="default" className="flex items-center gap-1">
            <Wifi className="h-3 w-3" />
            18 Online
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1">
            <WifiOff className="h-3 w-3" />6 Offline
          </Badge>
        </div>
      </div>

      {/* Fleet Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Vehicles</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">8 trucks, 6 helicopters, 10 drones</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cold Chain</CardTitle>
            <Thermometer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Temperature monitored</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Drone Fleet</CardTitle>
            <Drone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">10</div>
            <p className="text-xs text-muted-foreground">6 active, 4 charging</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Volunteers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">32 available, 15 deployed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deliveries Today</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">+12 from yesterday</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="fleet" className="space-y-4">
        <TabsList>
          <TabsTrigger value="fleet">Fleet Tracking</TabsTrigger>
          <TabsTrigger value="routes">Route Management</TabsTrigger>
          <TabsTrigger value="iot">IoT Monitoring</TabsTrigger>
          <TabsTrigger value="volunteers">Volunteer Network</TabsTrigger>
        </TabsList>

        <TabsContent value="fleet" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Vehicle List */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Vehicle Fleet Status</CardTitle>
                  <CardDescription>Real-time tracking with IoT sensors</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {vehicles.map((vehicle) => (
                      <div
                        key={vehicle.id}
                        className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${
                          selectedVehicle === vehicle.id ? "ring-2 ring-primary" : ""
                        }`}
                        onClick={() => setSelectedVehicle(vehicle.id)}
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            {vehicle.type === "Drone" ? (
                              <Drone className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <Truck className="h-4 w-4 text-muted-foreground" />
                            )}
                            <span className="font-medium">{vehicle.id}</span>
                          </div>
                          <Badge variant="outline">{vehicle.type}</Badge>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {vehicle.location}
                          </div>
                          {vehicle.connectivity === "Online" ? (
                            <Wifi className="h-3 w-3 text-green-500" />
                          ) : vehicle.connectivity === "Weak Signal" ? (
                            <Wifi className="h-3 w-3 text-yellow-500" />
                          ) : (
                            <WifiOff className="h-3 w-3 text-red-500" />
                          )}
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm">{vehicle.cargo}</span>
                          <Badge
                            variant={
                              vehicle.status === "En Route" || vehicle.status === "Delivering"
                                ? "default"
                                : vehicle.status === "Loading"
                                  ? "secondary"
                                  : vehicle.status === "Delivered"
                                    ? "outline"
                                    : "secondary"
                            }
                          >
                            {vehicle.status}
                          </Badge>
                          <div className="flex items-center gap-1 text-sm">
                            <Clock className="h-3 w-3" />
                            {vehicle.eta}
                          </div>
                          {vehicle.alerts > 0 && (
                            <Badge variant="destructive" className="flex items-center gap-1">
                              <AlertTriangle className="h-2 w-2" />
                              {vehicle.alerts}
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Vehicle Details */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {currentVehicle.type === "Drone" ? <Drone className="h-5 w-5" /> : <Truck className="h-5 w-5" />}
                    {currentVehicle.id} Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        {currentVehicle.type === "Drone" ? "Operator" : "Driver"}
                      </span>
                      <span className="text-sm font-medium">
                        {currentVehicle.type === "Drone" ? currentVehicle.operator : currentVehicle.driver}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Status</span>
                      <Badge variant="default">{currentVehicle.status}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Connectivity</span>
                      <div className="flex items-center gap-1">
                        {currentVehicle.connectivity === "Online" ? (
                          <Wifi className="h-3 w-3 text-green-500" />
                        ) : currentVehicle.connectivity === "Weak Signal" ? (
                          <Wifi className="h-3 w-3 text-yellow-500" />
                        ) : (
                          <WifiOff className="h-3 w-3 text-red-500" />
                        )}
                        <span className="text-sm">{currentVehicle.connectivity}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Vehicle Metrics</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm flex items-center gap-1">
                          <Fuel className="h-3 w-3" />
                          Fuel Level
                        </span>
                        <span className="text-sm">{currentVehicle.fuel}%</span>
                      </div>
                      <Progress value={currentVehicle.fuel} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm flex items-center gap-1">
                          <Battery className="h-3 w-3" />
                          Battery
                        </span>
                        <span className="text-sm">{currentVehicle.batteryLevel}%</span>
                      </div>
                      <Progress value={currentVehicle.batteryLevel} className="h-2" />
                    </div>
                  </div>

                  {currentVehicle.coldChain && (
                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Cold Chain Monitoring</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Temperature</span>
                          <span className="text-sm font-medium">{currentVehicle.temperature}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Humidity</span>
                          <span className="text-sm font-medium">{currentVehicle.humidity}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Navigation className="h-3 w-3 mr-1" />
                      Track
                    </Button>
                    <Button size="sm" variant="outline">
                      Contact
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="routes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI-Optimized Route Management</CardTitle>
              <CardDescription>Dynamic routing with weather and traffic integration</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {routes.map((route) => (
                  <div key={route.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <span className="font-medium">{route.id}</span>
                      <div className="text-sm text-muted-foreground">
                        {route.from} → {route.to}
                      </div>
                      <Badge
                        variant={
                          route.priority === "High"
                            ? "destructive"
                            : route.priority === "Medium"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {route.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-sm">
                        <div>{route.distance}</div>
                        <div className="text-muted-foreground">{route.duration}</div>
                      </div>
                      <div className="text-sm">
                        <div>Weather: {route.weatherCondition}</div>
                        <div className="text-muted-foreground">Road: {route.roadCondition}</div>
                      </div>
                      <Badge
                        variant={
                          route.status === "Active" ? "default" : route.status === "Planned" ? "secondary" : "outline"
                        }
                      >
                        {route.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        Optimize
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="iot" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cold Chain Monitoring</CardTitle>
                <CardDescription>Real-time temperature and humidity tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-primary/5 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Thermometer className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">Avg Temperature</span>
                      </div>
                      <div className="text-2xl font-bold">4.2°C</div>
                      <div className="text-xs text-muted-foreground">Within range</div>
                    </div>
                    <div className="p-3 bg-secondary/50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Package className="h-4 w-4" />
                        <span className="text-sm font-medium">Monitored Cargo</span>
                      </div>
                      <div className="text-2xl font-bold">12</div>
                      <div className="text-xs text-muted-foreground">Active shipments</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Temperature Compliance</span>
                      <span>98.5%</span>
                    </div>
                    <Progress value={98.5} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>IoT Device Status</CardTitle>
                <CardDescription>Sensor network health monitoring</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-green-900/20 rounded-lg border border-green-500/30">
                      <div className="flex items-center gap-2 mb-2">
                        <Wifi className="h-4 w-4 text-green-400" />
                        <span className="text-sm font-medium text-green-400">Online Devices</span>
                      </div>
                      <div className="text-2xl font-bold text-green-400">18</div>
                    </div>
                    <div className="p-3 bg-red-900/20 rounded-lg border border-red-500/30">
                      <div className="flex items-center gap-2 mb-2">
                        <WifiOff className="h-4 w-4 text-red-400" />
                        <span className="text-sm font-medium text-red-400">Offline Devices</span>
                      </div>
                      <div className="text-2xl font-bold text-red-400">6</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span>Network Coverage</span>
                      <span>75%</span>
                    </div>
                    <Progress value={75} className="h-2" />
                    <div className="flex justify-between items-center text-sm">
                      <span>Battery Health</span>
                      <span>89%</span>
                    </div>
                    <Progress value={89} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="volunteers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Volunteer Network</CardTitle>
              <CardDescription>Community-driven logistics support</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {volunteers.map((volunteer) => (
                  <div key={volunteer.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">{volunteer.name}</div>
                        <div className="text-sm text-muted-foreground">{volunteer.role}</div>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {volunteer.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={volunteer.experience === "Expert" ? "default" : "secondary"}>
                        {volunteer.experience}
                      </Badge>
                      <div className="text-sm">
                        <div>Rating: {volunteer.rating}/5</div>
                      </div>
                      <Badge variant={volunteer.status === "Available" ? "default" : "secondary"}>
                        {volunteer.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        Assign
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
