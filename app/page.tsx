"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DisasterMap } from "@/components/disaster-map"
import { SupplyChainTracker } from "@/components/supply-chain-tracker"
import { AlertsPanel } from "@/components/alerts-panel"
import { PredictionEngine } from "@/components/prediction-engine"
import { Analytics } from "@/components/analytics"
import { Logistics } from "@/components/logistics"
import { Teams } from "@/components/teams"
import { Settings } from "@/components/settings"
import { HospitalPortal } from "@/components/hospital-portal"
import { TelemedicineSystem } from "@/components/telemedicine-system"
import { DigitalTwin } from "@/components/digital-twin"
import { BlockchainVerification } from "@/components/blockchain-verification"
import { AIChatbotTriage } from "@/components/ai-chatbot-triage"

export default function DisasterReliefDashboard() {
  const [activeTab, setActiveTab] = useState("Disaster Map")

  const renderTabContent = () => {
    switch (activeTab) {
      case "Disaster Map":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <DisasterMap />
            </div>
            <div className="lg:col-span-1">
              <AlertsPanel />
            </div>
          </div>
        )
      case "AI Predictions":
        return <PredictionEngine />
      case "Supply Chain":
        return <SupplyChainTracker />
      case "Alerts":
        return <AlertsPanel />
      case "Analytics":
        return <Analytics />
      case "Logistics":
        return <Logistics />
      case "Hospital Portal":
        return <HospitalPortal />
      case "Telemedicine":
        return <TelemedicineSystem />
      case "AI Chatbot":
        return <AIChatbotTriage />
      case "Digital Twin":
        return <DigitalTwin />
      case "Blockchain":
        return <BlockchainVerification />
      case "Teams":
        return <Teams />
      case "Settings":
        return <Settings />
      default:
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <DisasterMap />
            </div>
            <div className="lg:col-span-1">
              <AlertsPanel />
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div className="flex">
        <DashboardSidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 p-6">{renderTabContent()}</main>
      </div>
    </div>
  )
}
