import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, ArrowLeft, Shield, Wrench, Clock, Users } from "lucide-react"

export default function SystemScaffoldingPage() {
  const specifications = [
    { label: "Load Capacity", value: "Up to 750 kg/m²" },
    { label: "Height Range", value: "Up to 60 meters" },
    { label: "Bay Length", value: "2.0m, 2.5m, 3.0m" },
    { label: "Platform Width", value: "0.6m, 0.9m, 1.2m" },
    { label: "Material", value: "High-grade steel" },
    { label: "Finish", value: "Hot-dip galvanized" },
  ]

  const applications = [
    "High-rise construction",
    "Commercial buildings",
    "Industrial facilities",
    "Bridge construction",
    "Renovation projects",
    "Complex architectural structures",
  ]

  const benefits = [
    {
      icon: Clock,
      title: "Fast Assembly",
      description:
        "Modular design allows for quick installation and dismantling, reducing labor costs and project timelines.",
    },
    {
      icon: Shield,
      title: "Enhanced Safety",
      description: "Built-in safety features including guardrails, toe boards, and secure locking mechanisms.",
    },
    {
      icon: Wrench,
      title: "Versatile Configuration",
      description: "Adaptable to various building shapes and construction requirements with minimal components.",
    },
    {
      icon: Users,
      title: "Easy Training",
      description: "Simple assembly process requires minimal training, reducing the learning curve for workers.",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 py-16">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/products" className="inline-flex items-center text-orange-600 hover:text-orange-700">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
        </div>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <Badge className="mb-4 bg-orange-100 text-orange-800">Premium System</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">System Scaffolding</h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Our premium modular scaffolding system is engineered for complex construction projects requiring maximum
              efficiency, safety, and versatility. Perfect for high-rise buildings and intricate architectural
              structures.
            </p>
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              Request Quote
            </Button>
          </div>
          <div className="relative">
            <Image
              src="/placeholder.svg?height=600&width=800&text=System+Scaffolding+Installation"
              alt="System Scaffolding Installation"
              width={800}
              height={600}
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>

        {/* Key Benefits */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Why Choose System Scaffolding?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <benefit.icon className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{benefit.title}</h3>
                  <p className="text-slate-600 text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="mb-16">
          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900">Technical Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {specifications.map((spec, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-2 border-b border-slate-200 last:border-b-0"
                    >
                      <span className="font-medium text-slate-700">{spec.label}</span>
                      <span className="text-slate-900 font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900">Ideal Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {applications.map((application, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                      <span className="text-slate-600">{application}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                  <p className="text-sm text-orange-800">
                    <strong>Note:</strong> Our system scaffolding is certified for use in all weather conditions and
                    meets international safety standards including EN 12811 and OSHA requirements.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features Gallery */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Product Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="overflow-hidden shadow-lg">
              <div className="aspect-video relative">
                <Image
                  src="/placeholder.svg?height=300&width=400&text=Modular+Components"
                  alt="Modular Components"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Modular Components</h3>
                <p className="text-slate-600">
                  Standardized components that fit together seamlessly, allowing for unlimited configuration
                  possibilities.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg">
              <div className="aspect-video relative">
                <Image
                  src="/placeholder.svg?height=300&width=400&text=Safety+Features"
                  alt="Safety Features"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Safety Features</h3>
                <p className="text-slate-600">
                  Integrated safety elements including self-locking connections and built-in fall protection systems.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg">
              <div className="aspect-video relative">
                <Image
                  src="/placeholder.svg?height=300&width=400&text=Durability+Testing"
                  alt="Durability Testing"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Proven Durability</h3>
                <p className="text-slate-600">
                  Hot-dip galvanized finish provides superior corrosion resistance for long-lasting performance.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-slate-900 text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Contact our experts today to discuss your system scaffolding requirements and receive a customized quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              Request Quote
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-slate-900 bg-transparent"
            >
              Download Specifications
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
