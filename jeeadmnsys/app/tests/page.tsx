"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, Clock, Users, Search, ExternalLink, GraduationCap, Filter } from "lucide-react"
import { MockTestService, type MockTest } from "@/lib/mock-test-service"

export default function PublicTestInterface() {
  const [tests, setTests] = useState<MockTest[]>([])
  const [filteredTests, setFilteredTests] = useState<MockTest[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSubject, setSelectedSubject] = useState("all")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadTests()

    const handleTestsUpdated = () => {
      loadTests()
    }

    window.addEventListener("mockTestsUpdated", handleTestsUpdated)
    return () => window.removeEventListener("mockTestsUpdated", handleTestsUpdated)
  }, [])

  useEffect(() => {
    filterTests()
  }, [tests, searchTerm, selectedSubject])

  const loadTests = () => {
    setTests(MockTestService.getActiveTests())
    setIsLoading(false)
  }

  const filterTests = () => {
    let filtered = tests

    if (searchTerm) {
      filtered = filtered.filter(
        (test) =>
          test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          test.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (selectedSubject !== "all") {
      filtered = filtered.filter((test) => test.subject === selectedSubject)
    }

    setFilteredTests(filtered)
  }

  const getSubjects = () => {
    const subjects = Array.from(new Set(tests.map((test) => test.subject)))
    return subjects
  }

  const handleStartTest = (testUrl: string, testTitle: string) => {
    // Track test attempt (in a real app, you'd send this to analytics)
    console.log(`[v0] Starting test: ${testTitle}`)
    window.open(testUrl, "_blank")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading tests...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-primary rounded-lg">
              <GraduationCap className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">JEE Mock Tests</h1>
              <p className="text-muted-foreground">Practice tests to boost your JEE preparation</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tests by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  {getSubjects().map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {filteredTests.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">
                {tests.length === 0 ? "No tests available" : "No tests match your search"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {tests.length === 0
                  ? "Check back later for new mock tests"
                  : "Try adjusting your search terms or filters"}
              </p>
              {searchTerm || selectedSubject !== "all" ? (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedSubject("all")
                  }}
                >
                  Clear Filters
                </Button>
              ) : null}
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2">Available Tests ({filteredTests.length})</h2>
              <p className="text-muted-foreground">
                Click "Start Test" to begin any mock test. Tests will open in a new window.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTests.map((test) => (
                <Card key={test.id} className="hover:shadow-lg transition-all duration-200 hover:scale-[1.02]">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="secondary" className="mb-2">
                        {test.subject}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg leading-tight">{test.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{test.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{test.duration} min</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{test.totalQuestions} questions</span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <Button className="w-full" onClick={() => handleStartTest(test.testUrl, test.title)}>
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Start Test
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="border-t bg-card mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              <span className="font-semibold">JEE Mock Tests</span>
            </div>
            <p className="text-sm text-muted-foreground">Practice makes perfect. Good luck with your preparation!</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
