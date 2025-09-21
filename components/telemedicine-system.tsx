"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Video, MessageSquare, Clock, Heart, Thermometer, Activity, User } from "lucide-react"

export function TelemedicineSystem() {
  const [activeConsultations, setActiveConsultations] = useState(12)
  const [waitingPatients, setWaitingPatients] = useState(8)

  const consultations = [
    {
      id: "1",
      patient: "Sarah Johnson",
      age: 34,
      condition: "Respiratory Issues",
      priority: "High",
      duration: "15 min",
      status: "In Progress",
      vitals: { temp: "101.2°F", hr: "88 bpm", bp: "120/80" },
    },
    {
      id: "2",
      patient: "Michael Chen",
      age: 67,
      condition: "Diabetes Follow-up",
      priority: "Medium",
      duration: "8 min",
      status: "Waiting",
      vitals: { temp: "98.6°F", hr: "72 bpm", bp: "140/90" },
    },
    {
      id: "3",
      patient: "Emma Rodriguez",
      age: 28,
      condition: "Mental Health",
      priority: "Medium",
      duration: "22 min",
      status: "In Progress",
      vitals: { temp: "98.4°F", hr: "76 bpm", bp: "115/75" },
    },
  ]

  const triageQueue = [
    {
      id: "t1",
      patient: "Anonymous User #1247",
      symptoms: "Chest pain, shortness of breath",
      aiTriage: "High Priority - Possible cardiac event",
      waitTime: "2 min",
      riskScore: 85,
    },
    {
      id: "t2",
      patient: "Anonymous User #1248",
      symptoms: "Fever, cough, fatigue",
      aiTriage: "Medium Priority - Respiratory infection likely",
      waitTime: "5 min",
      riskScore: 65,
    },
    {
      id: "t3",
      patient: "Anonymous User #1249",
      symptoms: "Headache, nausea",
      aiTriage: "Low Priority - Monitor symptoms",
      waitTime: "12 min",
      riskScore: 35,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Telemedicine System</h1>
          <p className="text-muted-foreground">AI-powered triage and remote healthcare delivery</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="default" className="flex items-center gap-1">
            <Video className="h-3 w-3" />
            {activeConsultations} Active
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {waitingPatients} Waiting
          </Badge>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Consultations</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">+12% from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Triage Accuracy</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.2%</div>
            <p className="text-xs text-muted-foreground">Validated diagnoses</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Wait Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2 min</div>
            <p className="text-xs text-muted-foreground">-30% improvement</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Patient Satisfaction</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.8/5</div>
            <p className="text-xs text-muted-foreground">Based on 234 reviews</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="consultations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="consultations">Active Consultations</TabsTrigger>
          <TabsTrigger value="triage">AI Triage Queue</TabsTrigger>
          <TabsTrigger value="chatbot">AI Chatbot</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="consultations" className="space-y-4">
          <div className="grid gap-4">
            {consultations.map((consultation) => (
              <Card key={consultation.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{consultation.patient}</CardTitle>
                        <CardDescription>
                          Age {consultation.age} • {consultation.condition}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={consultation.priority === "High" ? "destructive" : "secondary"}>
                        {consultation.priority}
                      </Badge>
                      <Badge variant={consultation.status === "In Progress" ? "default" : "outline"}>
                        {consultation.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">Vital Signs</h4>
                      <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Thermometer className="h-3 w-3" />
                          {consultation.vitals.temp}
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {consultation.vitals.hr}
                        </div>
                        <div className="flex items-center gap-1">
                          <Activity className="h-3 w-3" />
                          {consultation.vitals.bp}
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button size="sm" variant="outline">
                        <MessageSquare className="h-3 w-3 mr-1" />
                        Chat
                      </Button>
                      <Button size="sm">
                        <Video className="h-3 w-3 mr-1" />
                        Join Call
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="triage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Triage Queue</CardTitle>
              <CardDescription>Automated patient prioritization and risk assessment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {triageQueue.map((patient) => (
                  <div key={patient.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{patient.patient}</h4>
                        <Badge
                          variant={
                            patient.riskScore > 70 ? "destructive" : patient.riskScore > 40 ? "secondary" : "outline"
                          }
                        >
                          Risk Score: {patient.riskScore}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">Symptoms: {patient.symptoms}</p>
                      <p className="text-sm font-medium text-primary">{patient.aiTriage}</p>
                    </div>
                    <div className="flex items-center space-x-4 ml-4">
                      <div className="text-right">
                        <p className="text-sm font-medium">Wait: {patient.waitTime}</p>
                      </div>
                      <Button size="sm">Assign Doctor</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="chatbot" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Medical Chatbot Interface</CardTitle>
              <CardDescription>Test and monitor the AI triage chatbot</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border rounded-lg p-4 h-96 overflow-y-auto bg-muted/20">
                  <div className="space-y-4">
                    <div className="flex justify-start">
                      <div className="bg-primary text-primary-foreground p-3 rounded-lg max-w-xs">
                        Hello! I'm your AI medical assistant. Please describe your symptoms and I'll help assess your
                        condition.
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-secondary p-3 rounded-lg max-w-xs">
                        I've been having chest pain and shortness of breath for the past hour.
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-destructive text-destructive-foreground p-3 rounded-lg max-w-xs">
                        This sounds serious. Based on your symptoms, I recommend immediate medical attention. I'm
                        connecting you with an emergency doctor now.
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Input placeholder="Type a test message..." className="flex-1" />
                  <Button>Send</Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="p-3 bg-card rounded-lg">
                    <h4 className="font-medium">Response Time</h4>
                    <p className="text-2xl font-bold text-primary">1.2s</p>
                  </div>
                  <div className="p-3 bg-card rounded-lg">
                    <h4 className="font-medium">Accuracy Rate</h4>
                    <p className="text-2xl font-bold text-primary">94.2%</p>
                  </div>
                  <div className="p-3 bg-card rounded-lg">
                    <h4 className="font-medium">Conversations Today</h4>
                    <p className="text-2xl font-bold text-primary">156</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Consultation Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Respiratory Issues</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-secondary rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "65%" }}></div>
                      </div>
                      <span className="text-sm">65%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Mental Health</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-secondary rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "45%" }}></div>
                      </div>
                      <span className="text-sm">45%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Chronic Conditions</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-secondary rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "30%" }}></div>
                      </div>
                      <span className="text-sm">30%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">Average Session Duration</span>
                    <span className="font-medium">12.4 min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Patient Satisfaction</span>
                    <span className="font-medium">4.8/5.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Follow-up Rate</span>
                    <span className="font-medium">78%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Emergency Referrals</span>
                    <span className="font-medium">12%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
