// "use client"

// import { Button } from "@/components/ui/button"
// import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { useRouter } from "next/navigation"
// import { GraduationCap, BookOpen, Users, TrendingUp, ArrowRight, Shield } from "lucide-react"

// export default function HomePage() {
//   const router = useRouter()

//   return (
//     <div className="min-h-screen bg-background">
//       <header className="border-b bg-card">
//         <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className="p-2 bg-primary rounded-lg">
//               <GraduationCap className="h-6 w-6 text-primary-foreground" />
//             </div>
//             <span className="text-xl font-bold">JEE Mock Tests</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <Button variant="outline" onClick={() => router.push("/tests")}>
//               <BookOpen className="h-4 w-4 mr-2" />
//               Browse Tests
//             </Button>
//             <Button variant="ghost" onClick={() => router.push("/admin/login")}>
//               <Shield className="h-4 w-4 mr-2" />
//               Admin
//             </Button>
//           </div>
//         </div>
//       </header>

//       <main>
//         {/* Hero Section */}
//         <section className="container mx-auto px-4 py-16 text-center">
//           <div className="max-w-3xl mx-auto">
//             <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
//               Master JEE with
//               <span className="text-primary"> Mock Tests</span>
//             </h1>
//             <p className="text-xl text-muted-foreground mb-8">
//               Practice with our comprehensive collection of JEE Main and Advanced mock tests. Boost your confidence and
//               improve your scores.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Button size="lg" onClick={() => router.push("/tests")}>
//                 <BookOpen className="h-5 w-5 mr-2" />
//                 Start Practicing Now
//                 <ArrowRight className="h-5 w-5 ml-2" />
//               </Button>
//               <Button size="lg" variant="outline" onClick={() => router.push("/tests")}>
//                 Browse All Tests
//               </Button>
//             </div>
//           </div>
//         </section>

//         {/* Features Section */}
//         <section className="bg-muted/50 py-16">
//           <div className="container mx-auto px-4">
//             <div className="text-center mb-12">
//               <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Our Mock Tests?</h2>
//               <p className="text-muted-foreground max-w-2xl mx-auto">
//                 Our platform provides the most comprehensive and realistic JEE preparation experience
//               </p>
//             </div>

//             <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
//               <Card>
//                 <CardHeader>
//                   <div className="p-2 bg-primary rounded-lg w-fit">
//                     <BookOpen className="h-6 w-6 text-primary-foreground" />
//                   </div>
//                   <CardTitle>Comprehensive Coverage</CardTitle>
//                   <CardDescription>
//                     Tests covering all subjects - Physics, Chemistry, and Mathematics with detailed solutions
//                   </CardDescription>
//                 </CardHeader>
//               </Card>

//               <Card>
//                 <CardHeader>
//                   <div className="p-2 bg-accent rounded-lg w-fit">
//                     <TrendingUp className="h-6 w-6 text-accent-foreground" />
//                   </div>
//                   <CardTitle>Performance Tracking</CardTitle>
//                   <CardDescription>
//                     Monitor your progress and identify areas for improvement with detailed analytics
//                   </CardDescription>
//                 </CardHeader>
//               </Card>

//               <Card>
//                 <CardHeader>
//                   <div className="p-2 bg-chart-3 rounded-lg w-fit">
//                     <Users className="h-6 w-6 text-white" />
//                   </div>
//                   <CardTitle>Realistic Experience</CardTitle>
//                   <CardDescription>
//                     Timed tests that simulate the actual JEE exam environment and difficulty level
//                   </CardDescription>
//                 </CardHeader>
//               </Card>
//             </div>
//           </div>
//         </section>

//         {/* CTA Section */}
//         <section className="container mx-auto px-4 py-16 text-center">
//           <div className="max-w-2xl mx-auto">
//             <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Ace Your JEE?</h2>
//             <p className="text-muted-foreground mb-8">
//               Join thousands of students who have improved their JEE scores with our mock tests
//             </p>
//             <Button size="lg" onClick={() => router.push("/tests")}>
//               <BookOpen className="h-5 w-5 mr-2" />
//               Start Your First Test
//             </Button>
//           </div>
//         </section>
//       </main>

//       <footer className="border-t bg-card">
//         <div className="container mx-auto px-4 py-8">
//           <div className="text-center">
//             <div className="flex items-center justify-center gap-2 mb-2">
//               <GraduationCap className="h-5 w-5 text-primary" />
//               <span className="font-semibold">JEE Mock Tests</span>
//             </div>
//             <p className="text-sm text-muted-foreground">
//               Empowering students to achieve their JEE dreams through quality practice tests
//             </p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   )
// }
import { redirect } from "next/navigation";

export default function RootRedirect() {
  redirect("/admin/login");
}
