"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Shield,
  CheckCircle,
  AlertTriangle,
  Clock,
  Hash,
  Link,
  Eye,
  Download,
  Upload,
  Zap,
  Globe,
  Lock,
  Unlock,
} from "lucide-react"

interface BlockchainTransaction {
  id: string
  hash: string
  timestamp: Date
  type: "supply_delivery" | "resource_allocation" | "medical_supply" | "personnel_deployment"
  status: "verified" | "pending" | "failed" | "tampered"
  sender: string
  receiver: string
  payload: any
  gasUsed: number
  confirmations: number
}

interface SupplyChainRecord {
  id: string
  itemType: string
  quantity: number
  origin: string
  destination: string
  currentLocation: string
  temperature: number
  humidity: number
  tamperAlerts: number
  blockchainHash: string
  verificationStatus: "verified" | "pending" | "compromised"
  lastUpdated: Date
}

export function BlockchainVerification() {
  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)
  const [verificationInput, setVerificationInput] = useState("")

  const transactions: BlockchainTransaction[] = [
    {
      id: "TX001",
      hash: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12",
      timestamp: new Date(Date.now() - 300000),
      type: "medical_supply",
      status: "verified",
      sender: "Manila Medical Hub",
      receiver: "Disaster Zone Alpha",
      payload: { items: "Insulin", quantity: 500, temperature: "2-8°C" },
      gasUsed: 21000,
      confirmations: 12,
    },
    {
      id: "TX002",
      hash: "0x2b3c4d5e6f7890abcdef1234567890abcdef1234",
      timestamp: new Date(Date.now() - 600000),
      type: "supply_delivery",
      status: "verified",
      sender: "Cebu Distribution Center",
      receiver: "Evacuation Center B",
      payload: { items: "Food Packages", quantity: 1000, weight: "2.5kg each" },
      gasUsed: 18500,
      confirmations: 8,
    },
    {
      id: "TX003",
      hash: "0x3c4d5e6f7890abcdef1234567890abcdef123456",
      timestamp: new Date(Date.now() - 900000),
      type: "personnel_deployment",
      status: "pending",
      sender: "Emergency Response HQ",
      receiver: "Field Hospital C",
      payload: { personnel: "Medical Team", count: 12, specialization: "Trauma Care" },
      gasUsed: 0,
      confirmations: 2,
    },
    {
      id: "TX004",
      hash: "0x4d5e6f7890abcdef1234567890abcdef12345678",
      timestamp: new Date(Date.now() - 1200000),
      type: "medical_supply",
      status: "tampered",
      sender: "Regional Pharmacy",
      receiver: "Mobile Clinic D",
      payload: { items: "Antibiotics", quantity: 200, temperature: "15-25°C" },
      gasUsed: 19800,
      confirmations: 15,
    },
  ]

  const supplyRecords: SupplyChainRecord[] = [
    {
      id: "SC001",
      itemType: "Medical Supplies - Insulin",
      quantity: 500,
      origin: "Manila Medical Hub",
      destination: "Disaster Zone Alpha",
      currentLocation: "In Transit - Highway 54",
      temperature: 4.2,
      humidity: 45,
      tamperAlerts: 0,
      blockchainHash: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12",
      verificationStatus: "verified",
      lastUpdated: new Date(Date.now() - 180000),
    },
    {
      id: "SC002",
      itemType: "Food Packages",
      quantity: 1000,
      origin: "Cebu Distribution Center",
      destination: "Evacuation Center B",
      currentLocation: "Delivered",
      temperature: 22.1,
      humidity: 52,
      tamperAlerts: 0,
      blockchainHash: "0x2b3c4d5e6f7890abcdef1234567890abcdef1234",
      verificationStatus: "verified",
      lastUpdated: new Date(Date.now() - 600000),
    },
    {
      id: "SC003",
      itemType: "Medical Supplies - Antibiotics",
      quantity: 200,
      origin: "Regional Pharmacy",
      destination: "Mobile Clinic D",
      currentLocation: "Storage Facility",
      temperature: 28.5,
      humidity: 65,
      tamperAlerts: 3,
      blockchainHash: "0x4d5e6f7890abcdef1234567890abcdef12345678",
      verificationStatus: "compromised",
      lastUpdated: new Date(Date.now() - 1200000),
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "default"
      case "pending":
        return "secondary"
      case "failed":
      case "tampered":
      case "compromised":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-600" />
      case "failed":
      case "tampered":
      case "compromised":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const verifyTransaction = () => {
    if (!verificationInput.trim()) return
    // Simulate verification process
    console.log("Verifying transaction:", verificationInput)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Blockchain Verification System</h1>
          <p className="text-muted-foreground">Immutable supply chain tracking and tamper detection</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="default" className="flex items-center gap-1">
            <Shield className="h-3 w-3" />
            Blockchain Active
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Zap className="h-3 w-3" />
            {transactions.filter((t) => t.status === "verified").length} Verified
          </Badge>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
            <Hash className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{transactions.length}</div>
            <p className="text-xs text-muted-foreground">+3 in last hour</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verified Records</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {transactions.filter((t) => t.status === "verified").length}
            </div>
            <p className="text-xs text-muted-foreground">98.7% success rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tamper Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {transactions.filter((t) => t.status === "tampered").length}
            </div>
            <p className="text-xs text-muted-foreground">Immediate attention required</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Network Health</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">99.2%</div>
            <p className="text-xs text-muted-foreground">Uptime this month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="transactions" className="space-y-4">
        <TabsList>
          <TabsTrigger value="transactions">Transaction Log</TabsTrigger>
          <TabsTrigger value="supply-chain">Supply Chain Tracking</TabsTrigger>
          <TabsTrigger value="verification">Manual Verification</TabsTrigger>
          <TabsTrigger value="analytics">Blockchain Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Blockchain Transaction Log</CardTitle>
              <CardDescription>Real-time immutable transaction records</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      selectedTransaction === transaction.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() =>
                      setSelectedTransaction(selectedTransaction === transaction.id ? null : transaction.id)
                    }
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(transaction.status)}
                        <span className="font-medium">{transaction.id}</span>
                        <Badge variant="outline">{transaction.type.replace("_", " ")}</Badge>
                        <Badge variant={getStatusColor(transaction.status)}>{transaction.status.toUpperCase()}</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">
                          {transaction.timestamp.toLocaleTimeString()}
                        </span>
                        <Badge variant="outline">{transaction.confirmations} confirmations</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div>
                        <div className="text-sm text-muted-foreground">From</div>
                        <div className="font-medium">{transaction.sender}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">To</div>
                        <div className="font-medium">{transaction.receiver}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Hash className="h-3 w-3" />
                        <span className="font-mono text-xs">{transaction.hash.substring(0, 20)}...</span>
                      </div>
                      <div>Gas: {transaction.gasUsed.toLocaleString()}</div>
                    </div>

                    {selectedTransaction === transaction.id && (
                      <div className="mt-4 pt-4 border-t space-y-3">
                        <div>
                          <div className="text-sm font-medium mb-2">Transaction Details</div>
                          <div className="bg-muted/50 p-3 rounded text-sm">
                            <pre>{JSON.stringify(transaction.payload, null, 2)}</pre>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3 mr-1" />
                            View on Explorer
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3 mr-1" />
                            Export
                          </Button>
                          {transaction.status === "tampered" && (
                            <Button size="sm" variant="destructive">
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              Investigate
                            </Button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="supply-chain" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Supply Chain Tracking</CardTitle>
              <CardDescription>Blockchain-verified supply chain with tamper detection</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {supplyRecords.map((record) => (
                  <div key={record.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(record.verificationStatus)}
                        <span className="font-medium">{record.id}</span>
                        <Badge variant={getStatusColor(record.verificationStatus)}>
                          {record.verificationStatus.toUpperCase()}
                        </Badge>
                        {record.tamperAlerts > 0 && (
                          <Badge variant="destructive" className="flex items-center gap-1">
                            <AlertTriangle className="h-2 w-2" />
                            {record.tamperAlerts} alerts
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Updated: {record.lastUpdated.toLocaleTimeString()}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div>
                        <div className="text-sm text-muted-foreground">Item</div>
                        <div className="font-medium">{record.itemType}</div>
                        <div className="text-sm">Quantity: {record.quantity}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Route</div>
                        <div className="font-medium">{record.origin}</div>
                        <div className="text-sm">→ {record.destination}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Current Location</div>
                        <div className="font-medium">{record.currentLocation}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">Environmental Conditions</div>
                        <div className="flex gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <span>Temp: {record.temperature}°C</span>
                            {record.temperature > 25 && record.itemType.includes("Medical") && (
                              <AlertTriangle className="h-3 w-3 text-red-500" />
                            )}
                          </div>
                          <div>Humidity: {record.humidity}%</div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">Blockchain Hash</div>
                        <div className="font-mono text-xs">{record.blockchainHash.substring(0, 30)}...</div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Link className="h-3 w-3 mr-1" />
                        Track Route
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3 mr-1" />
                        View History
                      </Button>
                      {record.verificationStatus === "compromised" && (
                        <Button size="sm" variant="destructive">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Report Issue
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Manual Verification</CardTitle>
                <CardDescription>Verify transaction hashes and supply chain records</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Transaction Hash or Record ID</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter hash or ID to verify..."
                      value={verificationInput}
                      onChange={(e) => setVerificationInput(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={verifyTransaction}>
                      <Shield className="h-4 w-4 mr-2" />
                      Verify
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium text-sm">Quick Verify</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {transactions.slice(0, 3).map((tx) => (
                      <Button
                        key={tx.id}
                        size="sm"
                        variant="outline"
                        onClick={() => setVerificationInput(tx.hash)}
                        className="justify-start"
                      >
                        <Hash className="h-3 w-3 mr-2" />
                        {tx.id} - {tx.hash.substring(0, 20)}...
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Bulk Verification</h4>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Upload className="h-3 w-3 mr-1" />
                        Upload CSV
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        <Download className="h-3 w-3 mr-1" />
                        Export Results
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Verification Results</CardTitle>
                <CardDescription>Real-time verification status and details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-green-900/20 rounded-lg border border-green-500/30">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span className="font-medium text-green-400">Verification Successful</span>
                    </div>
                    <div className="text-sm text-green-300">
                      <div>Hash: 0x1a2b3c4d5e6f7890abcdef1234567890abcdef12</div>
                      <div>Block: #847,293</div>
                      <div>Confirmations: 12</div>
                      <div>Status: Verified ✓</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Security Metrics</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Hash Integrity</span>
                        <span className="text-green-400">✓ Valid</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Digital Signature</span>
                        <span className="text-green-400">✓ Verified</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Timestamp</span>
                        <span className="text-green-400">✓ Authentic</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Chain of Custody</span>
                        <span className="text-green-400">✓ Intact</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Network Status</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span>Network Health</span>
                        <Badge variant="default">Excellent</Badge>
                      </div>
                      <Progress value={99.2} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Last Block: 2 min ago</span>
                        <span>Gas Price: 20 gwei</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Transaction Analytics</CardTitle>
                <CardDescription>Blockchain performance and security metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-primary/5 rounded-lg">
                      <div className="text-2xl font-bold text-primary">98.7%</div>
                      <div className="text-xs text-muted-foreground">Verification Success Rate</div>
                    </div>
                    <div className="p-3 bg-secondary/50 rounded-lg">
                      <div className="text-2xl font-bold">1.2s</div>
                      <div className="text-xs text-muted-foreground">Avg Confirmation Time</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Medical Supplies</span>
                      <span>45% of transactions</span>
                    </div>
                    <Progress value={45} className="h-2" />
                    <div className="flex justify-between text-sm">
                      <span>Supply Deliveries</span>
                      <span>30% of transactions</span>
                    </div>
                    <Progress value={30} className="h-2" />
                    <div className="flex justify-between text-sm">
                      <span>Personnel Deployment</span>
                      <span>25% of transactions</span>
                    </div>
                    <Progress value={25} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security Overview</CardTitle>
                <CardDescription>Tamper detection and threat analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-green-900/20 rounded-lg border border-green-500/30">
                      <div className="flex items-center gap-2 mb-1">
                        <Lock className="h-4 w-4 text-green-400" />
                        <span className="text-sm font-medium text-green-400">Secure</span>
                      </div>
                      <div className="text-2xl font-bold text-green-400">
                        {transactions.filter((t) => t.status === "verified").length}
                      </div>
                      <div className="text-xs text-muted-foreground">Verified Transactions</div>
                    </div>
                    <div className="p-3 bg-red-900/20 rounded-lg border border-red-500/30">
                      <div className="flex items-center gap-2 mb-1">
                        <Unlock className="h-4 w-4 text-red-400" />
                        <span className="text-sm font-medium text-red-400">Compromised</span>
                      </div>
                      <div className="text-2xl font-bold text-red-400">
                        {transactions.filter((t) => t.status === "tampered").length}
                      </div>
                      <div className="text-xs text-muted-foreground">Tampered Records</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Recent Security Events</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span>Temperature breach detected</span>
                        <Badge variant="destructive">High</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Unauthorized access attempt</span>
                        <Badge variant="secondary">Medium</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Chain integrity verified</span>
                        <Badge variant="outline">Info</Badge>
                      </div>
                    </div>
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
