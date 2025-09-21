# Resilient Health Response System (RHRS)

A comprehensive AI-powered disaster relief and healthcare management dashboard designed for emergency response coordination, hospital management, and real-time crisis monitoring.

## 🚀 Features

### Command & Control Dashboard
- **Real-time Disaster Monitoring** - Live tracking of active disasters with severity indicators
- **Interactive Disaster Map** - Geographic visualization with affected areas and resource locations
- **Predictive Analytics** - AI-powered forecasting for disaster impact and resource needs
- **Resource Allocation** - Dynamic distribution of personnel, supplies, and equipment

### Hospital Management Portal
- **Bed Capacity Tracking** - Real-time availability across ICU, emergency, and general wards
- **Staff Allocation** - Automated scheduling and workload distribution
- **Medical Supply Management** - Inventory tracking with automated reorder alerts
- **Patient Flow Analytics** - Admission, discharge, and transfer monitoring

### Telemedicine System
- **Video Consultations** - Secure patient-provider communication
- **AI Triage Queue** - Intelligent patient prioritization based on symptoms
- **Remote Monitoring** - Vital signs tracking and alert systems
- **Digital Health Records** - Integrated patient data management

### Logistics & Supply Chain
- **IoT Integration** - Real-time sensor data from vehicles and storage facilities
- **Cold-Chain Monitoring** - Temperature tracking for medical supplies
- **Drone Fleet Management** - Autonomous delivery coordination
- **Route Optimization** - AI-powered logistics planning

### AI Chatbot Triage
- **Symptom Assessment** - Interactive health screening
- **Risk Scoring** - Automated urgency level determination
- **Multi-language Support** - Accessible emergency assistance
- **Continuous Learning** - Model improvement through interaction data

### Digital Twin Simulation
- **Scenario Modeling** - "What-if" analysis for disaster response planning
- **Resource Impact Prediction** - Outcome forecasting for different allocation strategies
- **Cost-Benefit Analysis** - Financial planning for emergency responses
- **Recovery Time Estimation** - Timeline predictions for disaster recovery

### Blockchain Verification
- **Supply Chain Transparency** - Immutable tracking of medical supplies
- **Tamper Detection** - Cryptographic verification of critical resources
- **Audit Trail** - Complete transaction history for accountability
- **Smart Contracts** - Automated compliance and quality assurance

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Maps**: Interactive mapping components
- **Real-time**: WebSocket integration for live updates

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Quick Start

1. **Download the project**
   \`\`\`bash
   # Download ZIP from v0 or clone repository
   cd disaster-relief-dashboard
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open in browser**
   \`\`\`
   http://localhost:3000
   \`\`\`

### Alternative Setup (Recommended)
\`\`\`bash
npx create-next-app@latest my-disaster-dashboard --use-npm
# Copy project files into the new directory
\`\`\`

## 🎨 Design System

The dashboard features a modern dark UI with:
- **Color Palette**: Deep blacks with neon teal, yellow, and blue accents
- **Typography**: Clean, readable fonts optimized for emergency situations
- **Responsive Design**: Mobile-first approach with desktop enhancements
- **Accessibility**: WCAG compliant with high contrast ratios

## 📁 Project Structure

\`\`\`
disaster-relief-dashboard/
├── app/
│   ├── page.tsx              # Main dashboard page
│   ├── layout.tsx            # Root layout with theme
│   └── globals.css           # Global styles and theme tokens
├── components/
│   ├── dashboard-header.tsx   # Navigation and user controls
│   ├── dashboard-sidebar.tsx  # Main navigation menu
│   ├── disaster-map.tsx      # Interactive mapping component
│   ├── alerts-panel.tsx      # Live alerts and notifications
│   ├── hospital-portal.tsx   # Hospital management interface
│   ├── telemedicine-system.tsx # Healthcare delivery platform
│   ├── logistics.tsx         # Supply chain management
│   ├── ai-chatbot-triage.tsx # AI-powered patient triage
│   ├── digital-twin.tsx      # Simulation and modeling
│   └── blockchain-verification.tsx # Supply chain verification
└── README.md
\`\`\`

## 🚦 Usage

### Navigation
- Use the sidebar to switch between different system modules
- Each tab provides specialized functionality for different user roles
- Real-time data updates automatically across all components

### Key Workflows
1. **Emergency Response**: Monitor alerts → Assess resources → Deploy teams
2. **Hospital Management**: Check capacity → Allocate staff → Track supplies
3. **Patient Care**: Triage patients → Schedule consultations → Monitor remotely
4. **Logistics**: Track shipments → Monitor conditions → Optimize routes

## 🔧 Configuration

The system is designed to work out-of-the-box with mock data. For production deployment:

1. **Environment Variables**: Configure API endpoints and service credentials
2. **Database Integration**: Connect to your preferred database system
3. **Authentication**: Implement user management and role-based access
4. **Real-time Services**: Set up WebSocket connections for live updates

## 🤝 Contributing

This is a comprehensive disaster relief system designed for emergency management organizations. The modular architecture allows for easy customization and extension based on specific organizational needs.

## 📄 License

Built with Next.js and modern web technologies for reliable emergency response coordination.

---

**Emergency Contact**: For critical issues during disaster response, ensure backup communication channels are established.
