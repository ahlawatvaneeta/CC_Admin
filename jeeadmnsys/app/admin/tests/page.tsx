"use client"

import type React from "react"

import { AdminAuthGuard } from "@/components/admin-auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { BookOpen, Plus, Edit, Trash2, ExternalLink, ArrowLeft, Clock, Users } from "lucide-react"
import { MockTestService, type MockTest } from "@/lib/mock-test-service"

export default function TestManagement() {
  const router = useRouter()
  const [tests, setTests] = useState<MockTest[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingTest, setEditingTest] = useState<MockTest | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    duration: "",
    totalQuestions: "",
    description: "",
    testUrl: "",
    isActive: true,
  })
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    loadTests()
  }, [])

  const loadTests = () => {
    setTests(MockTestService.getAllTests())
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (!formData.title || !formData.testUrl) {
      setError("Please fill in all required fields")
      return
    }

    try {
      if (editingTest) {
        MockTestService.updateTest(editingTest.id, {
          title: formData.title,
          duration: Number.parseInt(formData.duration) || 180,
          totalQuestions: Number.parseInt(formData.totalQuestions) || 30,
          description: formData.description,
          testUrl: formData.testUrl,
          isActive: formData.isActive,
        })
        setSuccess("Test updated successfully!")
      } else {
        MockTestService.addTest({
          title: formData.title,
          duration: Number.parseInt(formData.duration) || 180,
          totalQuestions: Number.parseInt(formData.totalQuestions) || 30,
          description: formData.description,
          testUrl: formData.testUrl,
          isActive: formData.isActive,
        })
        setSuccess("Test added successfully!")
      }

      loadTests()
      resetForm()
      setIsAddDialogOpen(false)
      setEditingTest(null)
    } catch (err) {
      setError("Failed to save test. Please try again.")
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      duration: "",
      totalQuestions: "",
      description: "",
      testUrl: "",
      isActive: true,
    })
  }

  const handleEdit = (test: MockTest) => {
    setFormData({
      title: test.title,
      duration: test.duration.toString(),
      totalQuestions: test.totalQuestions.toString(),
      description: test.description,
      testUrl: test.testUrl,
      isActive: test.isActive,
    })
    setEditingTest(test)
    setIsAddDialogOpen(true)
  }

  const handleDelete = (testId: string) => {
    if (confirm("Are you sure you want to delete this test?")) {
      if (MockTestService.deleteTest(testId)) {
        setSuccess("Test deleted successfully!")
        loadTests()
      } else {
        setError("Failed to delete test.")
      }
    }
  }

  const toggleTestStatus = (testId: string) => {
    const test = tests.find((t) => t.id === testId)
    if (test) {
      MockTestService.updateTest(testId, { isActive: !test.isActive })
      loadTests()
    }
  }

  return (
    <AdminAuthGuard>
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={() => router.push("/admin/dashboard")}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div className="p-2 bg-primary rounded-lg">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Mock Test Management</h1>
                <p className="text-sm text-muted-foreground">Add and manage JEE mock tests</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => router.push("/tests")}>
                <ExternalLink className="h-4 w-4 mr-2" />
                View Public Site
              </Button>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={resetForm}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Test
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{editingTest ? "Edit Mock Test" : "Add New Mock Test"}</DialogTitle>
                    <DialogDescription>
                      {editingTest ? "Update the test details below" : "Fill in the details to create a new mock test"}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Test Title *</Label>
                      <Input
                        id="title"
                        placeholder="e.g., JEE Main Mock Test #1"
                        value={formData.title}
                        onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="duration">Duration (minutes)</Label>
                        <Input
                          id="duration"
                          type="number"
                          placeholder="180"
                          value={formData.duration}
                          onChange={(e) => setFormData((prev) => ({ ...prev, duration: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="totalQuestions">Total Questions</Label>
                        <Input
                          id="totalQuestions"
                          type="number"
                          placeholder="30"
                          value={formData.totalQuestions}
                          onChange={(e) => setFormData((prev) => ({ ...prev, totalQuestions: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="testUrl">Test URL *</Label>
                      <Input
                        id="testUrl"
                        type="url"
                        placeholder="https://example.com/test/physics-1 or http://localhost:3000"
                        value={formData.testUrl}
                        onChange={(e) => setFormData((prev) => ({ ...prev, testUrl: e.target.value }))}
                        required
                      />
                      <p className="text-xs text-muted-foreground">
                        Add your test URL or website homepage. Students will access it directly when they click "Start
                        Test".
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Brief description of the test content and topics covered"
                        value={formData.description}
                        onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                        rows={3}
                      />
                    </div>

                    {error && (
                      <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setIsAddDialogOpen(false)
                          setEditingTest(null)
                          resetForm()
                        }}
                      >
                        Cancel
                      </Button>
                      <Button type="submit">{editingTest ? "Update Test" : "Add Test"}</Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          {success && (
            <Alert className="mb-6">
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-6">
            {tests.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No mock tests yet</h3>
                  <p className="text-muted-foreground text-center mb-4">
                    Get started by adding your first JEE mock test
                  </p>
                  <Button onClick={() => setIsAddDialogOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Your First Test
                  </Button>
                </CardContent>
              </Card>
            ) : (
              tests.map((test) => (
                <Card key={test.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">{test.title}</CardTitle>
                          <Badge variant={test.isActive ? "default" : "secondary"}>
                            {test.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                        <CardDescription>{test.description}</CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => window.open(test.testUrl, "_blank")}>
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Open Test
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEdit(test)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(test.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{test.duration} min</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{test.totalQuestions} questions</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleTestStatus(test.id)}
                          className="h-auto p-0 text-sm"
                        >
                          {test.isActive ? "Deactivate" : "Activate"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </main>
      </div>
    </AdminAuthGuard>
  )
}
