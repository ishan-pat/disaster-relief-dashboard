"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Hospital, Users, Bed, Activity, AlertTriangle, TrendingUp, MapPin } from "lucide-react"

export function HospitalPortal() {
  const [selectedHospital, setSelectedHospital] = useState("general")

  const hospitals = [
    {
      id: "general",
      name: "City General Hospital",
      location: "Downtown District",
      capacity: 450,
      occupied: 387,
      available: 63,
      status: "High Capacity",
      emergency: 12,
      icu: 8,
      staff: 156,
      alerts: 3,
    },
    {
      id: "mercy",
      name: "Mercy Medical Center",
      location: "North District",
      capacity: 320,
      occupied: 245,
      available: 75,
      status: "Moderate",
      emergency: 8,
      icu: 12,
      staff: 98,
      alerts: 1,
    },
    {
      id: "regional",
      name: "Regional Trauma Center",
      location: "East District",
      capacity: 280,
      occupied: 267,
      available: 13,
      status: "Critical",
      emergency: 15,
      icu: 4,
      staff: 89,
      alerts: 7,
    },
  ]

  const currentHospital = hospitals.find((h) => h.id === selectedHospital) || hospitals[0]
  const occupancyRate = (currentHospital.occupied / currentHospital.capacity) * 100

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Hospital Management Portal</h1>
          <p className="text-muted-foreground">Real-time capacity monitoring and resource allocation</p>
        </div>
        <Badge variant={occupancyRate > 90 ? "destructive" : occupancyRate > 75 ? "secondary" : "default"}>
          System Status: {occupancyRate > 90 ? "Critical" : occupancyRate > 75 ? "High Load" : "Normal"}
        </Badge>
      </div>

      {/* Hospital Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {hospitals.map((hospital) => (
          <Card
            key={hospital.id}
            className={`cursor-pointer transition-all ${selectedHospital === hospital.id ? "ring-2 ring-primary" : ""}`}
            onClick={() => setSelectedHospital(hospital.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Hospital className="h-5 w-5 text-primary" />
                <Badge
                  variant={
                    hospital.status === "Critical"
                      ? "destructive"
                      : hospital.status === "High Capacity"
                        ? "secondary"
                        : "default"
                  }
                >
                  {hospital.status}
                </Badge>
              </div>
              <CardTitle className="text-lg">{hospital.name}</CardTitle>
              <CardDescription className="flex items-center">
                <MapPin className="h-3 w-3 mr-1" />
                {hospital.location}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Capacity</span>
                  <span>
                    {hospital.occupied}/{hospital.capacity}
                  </span>
                </div>
                <Progress value={(hospital.occupied / hospital.capacity) * 100} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{hospital.available} beds available</span>
                  <span>{hospital.alerts} alerts</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Hospital View */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="capacity">Capacity Management</TabsTrigger>
          <TabsTrigger value="staff">Staff Allocation</TabsTrigger>
          <TabsTrigger value="predictions">AI Predictions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Capacity</CardTitle>
                <Bed className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentHospital.capacity}</div>
                <p className="text-xs text-muted-foreground">{currentHospital.available} available</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Emergency Dept</CardTitle>
                <AlertTriangle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentHospital.emergency}</div>
                <p className="text-xs text-muted-foreground">patients waiting</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">ICU Beds</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentHospital.icu}</div>
                <p className="text-xs text-muted-foreground">available</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Staff On Duty</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentHospital.staff}</div>
                <p className="text-xs text-muted-foreground">active personnel</p>
              </CardContent>
            </Card>
          </div>

          {/* Real-time Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-destructive" />
                Active Alerts ({currentHospital.alerts})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-destructive/10 rounded-lg">
                  <div>
                    <p className="font-medium text-destructive">ICU Capacity Critical</p>
                    <p className="text-sm text-muted-foreground">Only 2 ICU beds remaining</p>
                  </div>
                  <Badge variant="destructive">High Priority</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                  <div>
                    <p className="font-medium">Staff Shortage - Night Shift</p>
                    <p className="text-sm text-muted-foreground">Need 3 additional nurses</p>
                  </div>
                  <Badge variant="secondary">Medium Priority</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                  <div>
                    <p className="font-medium">Equipment Maintenance Due</p>
                    <p className="text-sm text-muted-foreground">MRI Scanner #2 scheduled maintenance</p>
                  </div>
                  <Badge variant="outline">Low Priority</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="capacity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Bed Management</CardTitle>
              <CardDescription>Real-time bed allocation and availability</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">General Wards</label>
                    <Progress value={75} className="h-3" />
                    <p className="text-xs text-muted-foreground">285/380 occupied</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">ICU</label>
                    <Progress value={85} className="h-3" />
                    <p className="text-xs text-muted-foreground">34/40 occupied</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Emergency</label>
                    <Progress value={60} className="h-3" />
                    <p className="text-xs text-muted-foreground">18/30 occupied</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm">Request Transfer</Button>
                  <Button size="sm" variant="outline">
                    Discharge Planning
                  </Button>
                  <Button size="sm" variant="outline">
                    Emergency Prep
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="staff" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Staff Allocation</CardTitle>
              <CardDescription>Current staffing levels and shift management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Current Shift</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Doctors</span>
                      <Badge variant="default">24 on duty</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Nurses</span>
                      <Badge variant="secondary">89 on duty</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Support Staff</span>
                      <Badge variant="outline">43 on duty</Badge>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-medium">Upcoming Shifts</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Night Shift (11 PM)</span>
                      <span className="text-destructive">3 nurses short</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Morning Shift (7 AM)</span>
                      <span className="text-green-600">Fully staffed</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                AI-Powered Predictions
              </CardTitle>
              <CardDescription>Predictive analytics for capacity planning</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <h4 className="font-medium text-primary">Next 24 Hours</h4>
                    <p className="text-sm text-muted-foreground mt-1">Expected 15% increase in admissions</p>
                    <p className="text-xs text-muted-foreground mt-2">Based on weather patterns and historical data</p>
                  </div>
                  <div className="p-4 bg-secondary/50 rounded-lg">
                    <h4 className="font-medium">Peak Hours</h4>
                    <p className="text-sm text-muted-foreground mt-1">2 PM - 6 PM expected surge</p>
                    <p className="text-xs text-muted-foreground mt-2">Recommend additional staff scheduling</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm">Auto-Schedule Staff</Button>
                  <Button size="sm" variant="outline">
                    View Full Forecast
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
