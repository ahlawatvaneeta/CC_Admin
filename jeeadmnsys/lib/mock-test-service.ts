export interface MockTest {
  id: string
  title: string
  duration: number
  totalQuestions: number
  description: string
  testUrl: string
  isActive: boolean
  createdAt: string
}

export class MockTestService {
  private static readonly STORAGE_KEY = "mockTests"

  static getAllTests(): MockTest[] {
    if (typeof window === "undefined") return []

    const savedTests = localStorage.getItem(this.STORAGE_KEY)
    if (savedTests) {
      return JSON.parse(savedTests)
    }

    // Initialize with sample data if no tests exist
    const sampleTests: MockTest[] = [
      {
        id: "1",
        title: "JEE Main Physics Mock Test #1",
        duration: 180,
        totalQuestions: 30,
        description: "Comprehensive physics test covering mechanics, thermodynamics, and optics",
        testUrl: "https://example.com/test/physics-1",
        isActive: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        title: "JEE Main Chemistry Mock Test #1",
        duration: 180,
        totalQuestions: 30,
        description: "Organic, inorganic, and physical chemistry concepts",
        testUrl: "https://example.com/test/chemistry-1",
        isActive: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: "3",
        title: "JEE Main Mathematics Mock Test #1",
        duration: 180,
        totalQuestions: 30,
        description: "Algebra, calculus, coordinate geometry, and trigonometry",
        testUrl: "https://example.com/test/mathematics-1",
        isActive: true,
        createdAt: new Date().toISOString(),
      },
    ]

    this.saveTests(sampleTests)
    return sampleTests
  }

  static getActiveTests(): MockTest[] {
    return this.getAllTests().filter((test) => test.isActive)
  }

  static saveTests(tests: MockTest[]): void {
    if (typeof window === "undefined") return
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tests))

    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent("mockTestsUpdated", { detail: tests }))
  }

  static addTest(test: Omit<MockTest, "id" | "createdAt">): MockTest {
    const newTest: MockTest = {
      ...test,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }

    const tests = this.getAllTests()
    const updatedTests = [...tests, newTest]
    this.saveTests(updatedTests)

    return newTest
  }

  static updateTest(id: string, updates: Partial<MockTest>): MockTest | null {
    const tests = this.getAllTests()
    const testIndex = tests.findIndex((test) => test.id === id)

    if (testIndex === -1) return null

    const updatedTest = { ...tests[testIndex], ...updates }
    tests[testIndex] = updatedTest
    this.saveTests(tests)

    return updatedTest
  }

  static deleteTest(id: string): boolean {
    const tests = this.getAllTests()
    const filteredTests = tests.filter((test) => test.id !== id)

    if (filteredTests.length === tests.length) return false

    this.saveTests(filteredTests)
    return true
  }

  static getTestStats() {
    const tests = this.getAllTests()
    const activeTests = tests.filter((test) => test.isActive)

    return {
      total: tests.length,
      active: activeTests.length,
      inactive: tests.length - activeTests.length,
    }
  }
}
