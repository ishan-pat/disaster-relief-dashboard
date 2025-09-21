"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  MessageSquare,
  Bot,
  User,
  AlertTriangle,
  Heart,
  Brain,
  Activity,
  Clock,
  TrendingUp,
  Shield,
  Zap,
} from "lucide-react"

interface ChatMessage {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
  riskScore?: number
  urgency?: "low" | "medium" | "high" | "critical"
}

interface TriageCase {
  id: string
  patientId: string
  symptoms: string[]
  aiAssessment: string
  riskScore: number
  urgency: "low" | "medium" | "high" | "critical"
  recommendedAction: string
  confidence: number
  timestamp: Date
  status: "pending" | "reviewed" | "escalated"
}

export function AIChatbotTriage() {
  const [activeChat, setActiveChat] = useState<string | null>(null)
  const [chatInput, setChatInput] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      type: "bot",
      content:
        "Hello! I'm your AI medical triage assistant. I'm here to help assess your symptoms and determine the appropriate level of care. Please describe what you're experiencing.",
      timestamp: new Date(),
    },
  ])

  const triageCases: TriageCase[] = [
    {
      id: "T001",
      patientId: "P12847",
      symptoms: ["chest pain", "shortness of breath", "sweating"],
      aiAssessment: "Possible acute coronary syndrome. Immediate medical attention required.",
      riskScore: 92,
      urgency: "critical",
      recommendedAction: "Emergency department immediately",
      confidence: 94,
      timestamp: new Date(Date.now() - 300000),
      status: "escalated",
    },
    {
      id: "T002",
      patientId: "P12848",
      symptoms: ["fever", "cough", "fatigue", "body aches"],
      aiAssessment: "Likely viral respiratory infection. Monitor symptoms and seek care if worsening.",
      riskScore: 45,
      urgency: "medium",
      recommendedAction: "Telemedicine consultation within 24 hours",
      confidence: 87,
      timestamp: new Date(Date.now() - 600000),
      status: "pending",
    },
    {
      id: "T003",
      patientId: "P12849",
      symptoms: ["headache", "mild nausea"],
      aiAssessment: "Tension headache likely. Rest and hydration recommended.",
      riskScore: 25,
      urgency: "low",
      recommendedAction: "Self-care with monitoring",
      confidence: 78,
      timestamp: new Date(Date.now() - 900000),
      status: "reviewed",
    },
    {
      id: "T004",
      patientId: "P12850",
      symptoms: ["severe abdominal pain", "vomiting", "fever"],
      aiAssessment: "Possible appendicitis or other acute abdominal condition.",
      riskScore: 78,
      urgency: "high",
      recommendedAction: "Emergency evaluation within 2 hours",
      confidence: 91,
      timestamp: new Date(Date.now() - 1200000),
      status: "pending",
    },
  ]

  const handleSendMessage = () => {
    if (!chatInput.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content: chatInput,
      timestamp: new Date(),
    }

    // Simulate AI response
    const aiResponse: ChatMessage = {
      id: (Date.now() + 1).toString(),
      type: "bot",
      content: generateAIResponse(chatInput),
      timestamp: new Date(),
      riskScore: Math.floor(Math.random() * 100),
      urgency: ["low", "medium", "high", "critical"][Math.floor(Math.random() * 4)] as any,
    }

    setMessages([...messages, userMessage, aiResponse])
    setChatInput("")
  }

  const generateAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase()
    if (lowerInput.includes("chest pain") || lowerInput.includes("heart")) {
      return "I understand you're experiencing chest pain. This could be serious. Can you tell me: Is the pain severe? Are you having trouble breathing? Any sweating or nausea? Based on your symptoms, I may recommend immediate medical attention."
    }
    if (lowerInput.includes("fever") || lowerInput.includes("cough")) {
      return "I see you have fever and cough symptoms. How long have you had these symptoms? What's your temperature? Any difficulty breathing? This information will help me assess the severity and recommend appropriate care."
    }
    if (lowerInput.includes("headache")) {
      return "Headaches can have various causes. Is this a sudden, severe headache or gradual? Any vision changes, neck stiffness, or nausea? How would you rate the pain on a scale of 1-10?"
    }
    return "Thank you for that information. Can you provide more details about your symptoms? When did they start? How severe are they on a scale of 1-10? Any other symptoms you're experiencing?"
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "destructive"
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "outline"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "escalated":
        return "destructive"
      case "pending":
        return "secondary"
      case "reviewed":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Chatbot Triage System</h1>
          <p className="text-muted-foreground">Intelligent symptom assessment and medical triage</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="default" className="flex items-center gap-1">
            <Bot className="h-3 w-3" />
            AI Active
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Zap className="h-3 w-3" />
            94.2% Accuracy
          </Badge>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Chats</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">+5 from last hour</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Triage Accuracy</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.2%</div>
            <p className="text-xs text-muted-foreground">Validated by doctors</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.2s</div>
            <p className="text-xs text-muted-foreground">Real-time processing</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Cases</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Escalated today</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="live-chat" className="space-y-4">
        <TabsList>
          <TabsTrigger value="live-chat">Live Chat Interface</TabsTrigger>
          <TabsTrigger value="triage-queue">Triage Queue</TabsTrigger>
          <TabsTrigger value="analytics">AI Analytics</TabsTrigger>
          <TabsTrigger value="training">Model Training</TabsTrigger>
        </TabsList>

        <TabsContent value="live-chat" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chat Interface */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-primary" />
                    AI Triage Chat Interface
                  </CardTitle>
                  <CardDescription>Interactive symptom assessment and risk evaluation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Chat Messages */}
                    <div className="border rounded-lg p-4 h-96 overflow-y-auto bg-muted/20">
                      <div className="space-y-4">
                        {messages.map((message) => (
                          <div
                            key={message.id}
                            className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                          >
                            <div
                              className={`max-w-xs lg:max-w-md p-3 rounded-lg ${
                                message.type === "user"
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-secondary text-secondary-foreground"
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                {message.type === "user" ? <User className="h-3 w-3" /> : <Bot className="h-3 w-3" />}
                                <span className="text-xs opacity-70">{message.timestamp.toLocaleTimeString()}</span>
                              </div>
                              <p className="text-sm">{message.content}</p>
                              {message.riskScore && (
                                <div className="mt-2 flex items-center gap-2">
                                  <Badge variant={getUrgencyColor(message.urgency || "low")} className="text-xs">
                                    Risk: {message.riskScore}%
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    {message.urgency?.toUpperCase()}
                                  </Badge>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Chat Input */}
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Describe your symptoms..."
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                        className="flex-1"
                      />
                      <Button onClick={handleSendMessage}>Send</Button>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex gap-2 flex-wrap">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setChatInput("I have chest pain and shortness of breath")}
                      >
                        Chest Pain
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setChatInput("I have fever and cough")}>
                        Fever & Cough
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setChatInput("I have a severe headache")}>
                        Headache
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setChatInput("I have abdominal pain")}>
                        Abdominal Pain
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Insights Panel */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    AI Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Current Session</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Risk Assessment</span>
                        <Badge variant="secondary">Medium</Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Confidence Level</span>
                        <span>87%</span>
                      </div>
                      <Progress value={87} className="h-2" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Detected Symptoms</h4>
                    <div className="space-y-1">
                      <Badge variant="outline" className="mr-1 mb-1">
                        Chest discomfort
                      </Badge>
                      <Badge variant="outline" className="mr-1 mb-1">
                        Breathing difficulty
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Recommendations</h4>
                    <div className="text-sm space-y-2">
                      <div className="p-2 bg-primary/5 rounded">
                        <p className="font-medium text-primary">Immediate Action</p>
                        <p className="text-xs text-muted-foreground">Seek emergency care if symptoms worsen</p>
                      </div>
                      <div className="p-2 bg-secondary/50 rounded">
                        <p className="font-medium">Follow-up</p>
                        <p className="text-xs text-muted-foreground">Schedule telemedicine consultation</p>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full" size="sm">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    Escalate to Doctor
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="triage-queue" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Triage Queue</CardTitle>
              <CardDescription>Cases processed by the AI triage system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {triageCases.map((case_) => (
                  <div key={case_.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-medium">{case_.id}</span>
                        <Badge variant="outline">Patient {case_.patientId}</Badge>
                        <Badge variant={getUrgencyColor(case_.urgency)}>{case_.urgency.toUpperCase()}</Badge>
                        <Badge variant={getStatusColor(case_.status)}>{case_.status.toUpperCase()}</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">{case_.timestamp.toLocaleTimeString()}</span>
                        <Badge variant="outline">Risk: {case_.riskScore}%</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-sm mb-2">Symptoms</h4>
                        <div className="flex flex-wrap gap-1">
                          {case_.symptoms.map((symptom, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {symptom}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-sm mb-2">AI Assessment</h4>
                        <p className="text-sm text-muted-foreground">{case_.aiAssessment}</p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-sm">
                        <span className="font-medium">Recommended Action:</span> {case_.recommendedAction}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Review
                        </Button>
                        <Button size="sm">Assign Doctor</Button>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Confidence: {case_.confidence}%</span>
                      <Progress value={case_.confidence} className="h-1 w-20" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Triage Performance</CardTitle>
                <CardDescription>AI model accuracy and efficiency metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Overall Accuracy</span>
                      <span>94.2%</span>
                    </div>
                    <Progress value={94.2} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Critical Case Detection</span>
                      <span>98.7%</span>
                    </div>
                    <Progress value={98.7} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>False Positive Rate</span>
                      <span>3.1%</span>
                    </div>
                    <Progress value={3.1} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Response Time</span>
                      <span>1.2s avg</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Usage Statistics</CardTitle>
                <CardDescription>Daily triage system utilization</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-primary/5 rounded-lg">
                      <div className="text-2xl font-bold text-primary">156</div>
                      <div className="text-xs text-muted-foreground">Chats Today</div>
                    </div>
                    <div className="p-3 bg-secondary/50 rounded-lg">
                      <div className="text-2xl font-bold">23</div>
                      <div className="text-xs text-muted-foreground">Active Now</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Critical Cases</span>
                      <span>8 (5.1%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>High Priority</span>
                      <span>24 (15.4%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Medium Priority</span>
                      <span>67 (42.9%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Low Priority</span>
                      <span>57 (36.5%)</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="training" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Model Training & Improvement
              </CardTitle>
              <CardDescription>Continuous learning and model optimization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="h-4 w-4 text-primary" />
                      <span className="font-medium">Model Version</span>
                    </div>
                    <div className="text-2xl font-bold">v2.4.1</div>
                    <div className="text-xs text-muted-foreground">Last updated: 2 days ago</div>
                  </div>
                  <div className="p-4 bg-secondary/50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="h-4 w-4" />
                      <span className="font-medium">Training Data</span>
                    </div>
                    <div className="text-2xl font-bold">47.2K</div>
                    <div className="text-xs text-muted-foreground">Validated cases</div>
                  </div>
                  <div className="p-4 bg-green-900/20 rounded-lg border border-green-500/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="h-4 w-4 text-green-400" />
                      <span className="font-medium text-green-400">Accuracy Trend</span>
                    </div>
                    <div className="text-2xl font-bold text-green-400">+2.3%</div>
                    <div className="text-xs text-muted-foreground">This month</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Recent Improvements</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Enhanced Cardiac Risk Assessment</p>
                        <p className="text-xs text-muted-foreground">Improved detection of acute coronary syndromes</p>
                      </div>
                      <Badge variant="default">+5.2% accuracy</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Respiratory Symptom Analysis</p>
                        <p className="text-xs text-muted-foreground">
                          Better differentiation of viral vs bacterial infections
                        </p>
                      </div>
                      <Badge variant="secondary">+3.8% accuracy</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm">Pediatric Triage Module</p>
                        <p className="text-xs text-muted-foreground">Specialized assessment for children under 12</p>
                      </div>
                      <Badge variant="outline">New Feature</Badge>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Retrain Model
                  </Button>
                  <Button size="sm" variant="outline">
                    Export Training Data
                  </Button>
                  <Button size="sm" variant="outline">
                    View Logs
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
