"use client"

import { AdminAuthGuard } from "@/components/admin-auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { BookOpen, Users, BarChart3, LogOut, Plus, TrendingUp } from "lucide-react"
import { MockTestService } from "@/lib/mock-test-service"

const PUBLIC_SITE: string = process.env.NEXT_PUBLIC_PUBLIC_SITE_URL ?? "";

function ViewPublicSiteButton() {
  const disabled = PUBLIC_SITE.trim() === "";

  return (
    <Button
      asChild
      variant="outline"
      disabled={disabled}
      title={disabled ? "Public site URL not set" : "Open public site"}
    >
      <a
        href={disabled ? "#" : PUBLIC_SITE}
        target="_blank"
        rel="noopener noreferrer"
      >
        <BookOpen className="h-4 w-4 mr-2" />
        View Public Site
      </a>
    </Button>
  );
}

export default function AdminDashboard() {
  const router = useRouter()

  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
  })

  useEffect(() => {
    updateStats()

    const handleTestsUpdated = () => {
      updateStats()
    }

    window.addEventListener("mockTestsUpdated", handleTestsUpdated)
    return () => window.removeEventListener("mockTestsUpdated", handleTestsUpdated)
  }, [])

  const updateStats = () => {
    setStats(MockTestService.getTestStats())
  }

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    router.push("/admin/login")
  }

  return (
    <AdminAuthGuard>
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">JEE Mock Tests</h1>
                <p className="text-sm text-muted-foreground">Admin Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ViewPublicSiteButton />
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card
              className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => router.push("/admin/tests")}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Tests</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{stats.total}</div>
                <p className="text-xs text-muted-foreground">All mock tests</p>
                <Button className="w-full mt-3" size="sm" onClick={() => router.push("/admin/tests")}>
                  <Plus className="h-4 w-4 mr-2" />
                  Manage Tests
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Tests</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">{stats.active}</div>
                <p className="text-xs text-muted-foreground">Available to students</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Students</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-2">248</div>
                <p className="text-xs text-muted-foreground">Registered students</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Test Attempts</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-3">1,247</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-1 mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest test submissions and student activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 bg-muted rounded-lg">
                    <div className="p-2 bg-primary rounded-full">
                      <BookOpen className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">New test submission</p>
                      <p className="text-sm text-muted-foreground">Student completed JEE Main Physics Mock Test #1</p>
                    </div>
                    <span className="text-sm text-muted-foreground">2 min ago</span>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-muted rounded-lg">
                    <div className="p-2 bg-accent rounded-full">
                      <Users className="h-4 w-4 text-accent-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">New student registration</p>
                      <p className="text-sm text-muted-foreground">Rahul Kumar joined the platform</p>
                    </div>
                    <span className="text-sm text-muted-foreground">15 min ago</span>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-muted rounded-lg">
                    <div className="p-2 bg-chart-3 rounded-full">
                      <TrendingUp className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">High performance alert</p>
                      <p className="text-sm text-muted-foreground">Student scored 95% on Chemistry Mock Test</p>
                    </div>
                    <span className="text-sm text-muted-foreground">1 hour ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </AdminAuthGuard>
  )
}
