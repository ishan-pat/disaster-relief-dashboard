import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users, MapPin, Phone, Mail, Shield, Activity } from "lucide-react"

export function Teams() {
  const teams = [
    {
      id: "T001",
      name: "Alpha Response Team",
      leader: "Dr. Maria Santos",
      members: 8,
      location: "Manila, Philippines",
      status: "Active",
      specialization: "Medical Response",
      contact: "+63 912 345 6789",
    },
    {
      id: "T002",
      name: "Bravo Logistics Team",
      leader: "Capt. John Rivera",
      members: 12,
      location: "Cebu, Philippines",
      status: "Deployed",
      specialization: "Supply Distribution",
      contact: "+63 912 345 6790",
    },
    {
      id: "T003",
      name: "Charlie Search & Rescue",
      leader: "Lt. Ana Cruz",
      members: 6,
      location: "Tacloban, Philippines",
      status: "Standby",
      specialization: "Search & Rescue",
      contact: "+63 912 345 6791",
    },
    {
      id: "T004",
      name: "Delta Engineering Team",
      leader: "Eng. Carlos Mendoza",
      members: 10,
      location: "Davao, Philippines",
      status: "Active",
      specialization: "Infrastructure Repair",
      contact: "+63 912 345 6792",
    },
  ]

  const personnel = [
    { name: "Dr. Maria Santos", role: "Team Leader", team: "Alpha", status: "Active", experience: "15 years" },
    { name: "Nurse Elena Rodriguez", role: "Medical Officer", team: "Alpha", status: "Active", experience: "8 years" },
    { name: "Capt. John Rivera", role: "Team Leader", team: "Bravo", status: "Deployed", experience: "12 years" },
    {
      name: "Sgt. Miguel Torres",
      role: "Logistics Coordinator",
      team: "Bravo",
      status: "Deployed",
      experience: "10 years",
    },
    { name: "Lt. Ana Cruz", role: "Team Leader", team: "Charlie", status: "Standby", experience: "9 years" },
    { name: "Eng. Carlos Mendoza", role: "Team Leader", team: "Delta", status: "Active", experience: "18 years" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Team Management</h1>
        <Users className="h-8 w-8 text-primary" />
      </div>

      {/* Team Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Teams</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">36 total personnel</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deployed Personnel</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">67% deployment rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18m</div>
            <p className="text-xs text-muted-foreground">Average mobilization</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Specializations</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">Medical, Logistics, S&R, Engineering</p>
          </CardContent>
        </Card>
      </div>

      {/* Team Status */}
      <Card>
        <CardHeader>
          <CardTitle>Team Status Overview</CardTitle>
          <CardDescription>Current deployment and availability of response teams</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {teams.map((team) => (
              <div key={team.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{team.name}</span>
                  </div>
                  <Badge variant="outline">{team.specialization}</Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {team.location}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm">{team.leader}</span>
                  <span className="text-sm text-muted-foreground">{team.members} members</span>
                  <Badge
                    variant={
                      team.status === "Active" ? "default" : team.status === "Deployed" ? "secondary" : "outline"
                    }
                  >
                    {team.status}
                  </Badge>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Phone className="h-3 w-3 mr-1" />
                      Contact
                    </Button>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Personnel Directory */}
      <Card>
        <CardHeader>
          <CardTitle>Personnel Directory</CardTitle>
          <CardDescription>Key personnel and their current assignments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {personnel.map((person, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback>
                      {person.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{person.name}</div>
                    <div className="text-sm text-muted-foreground">{person.role}</div>
                  </div>
                  <Badge variant="outline">Team {person.team}</Badge>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">{person.experience}</span>
                  <Badge
                    variant={
                      person.status === "Active" ? "default" : person.status === "Deployed" ? "secondary" : "outline"
                    }
                  >
                    {person.status}
                  </Badge>
                  <Button size="sm" variant="outline">
                    <Mail className="h-3 w-3 mr-1" />
                    Contact
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
