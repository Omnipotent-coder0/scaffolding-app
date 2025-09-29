import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, ArrowLeft, Wrench, DollarSign, Settings, Zap } from "lucide-react"

export default function TubeClampScaffoldingPage() {
  const specifications = [
    { label: "Tube Diameter", value: '48.3mm (1.9")' },
    { label: "Wall Thickness", value: "3.2mm - 4.0mm" },
    { label: "Load Capacity", value: "Up to 600 kg/m²" },
    { label: "Height Range", value: "Up to 50 meters" },
    { label: "Material", value: "BS EN 39 steel tubes" },
    { label: "Clamp Types", value: "Right angle, swivel, sleeve" },
  ]

  const applications = [
    "Renovation projects",
    "Irregular structures",
    "Temporary access",
    "Maintenance work",
    "Custom configurations",
    "Historic building restoration",
  ]

  const benefits = [
    {
      icon: Settings,
      title: "Ultimate Flexibility",
      description: "Adapt to any shape or structure with infinite configuration possibilities using tubes and clamps.",
    },
    {
      icon: DollarSign,
      title: "Cost Effective",
      description:
        "Lower initial investment and excellent value for money, especially for smaller or irregular projects.",
    },
    {
      icon: Wrench,
      title: "Easy Adjustments",
      description: "Make modifications on-site quickly without specialized tools or extensive reconfiguration.",
    },
    {
      icon: Zap,
      title: "Quick Setup",
      description: "Experienced crews can erect tube and clamp scaffolding rapidly for urgent access needs.",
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
            <Badge className="mb-4 bg-blue-100 text-blue-800">Traditional & Reliable</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Tube & Clamp Scaffolding</h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              The most versatile scaffolding solution available. Our tube and clamp system offers unmatched flexibility
              for complex shapes, renovations, and custom applications where standard systems fall short.
            </p>
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              Request Quote
            </Button>
          </div>
          <div className="relative">
            <Image
              src="/placeholder.svg?height=600&width=800&text=Tube+and+Clamp+Scaffolding"
              alt="Tube and Clamp Scaffolding"
              width={800}
              height={600}
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>

        {/* Key Benefits */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Why Choose Tube & Clamp?</h2>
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
                <CardTitle className="text-2xl text-slate-900">Perfect For</CardTitle>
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
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Advantage:</strong> Tube and clamp scaffolding can be configured to fit virtually any
                    structure, making it ideal for unique architectural challenges and renovation projects.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Component Types */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">System Components</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="overflow-hidden shadow-lg">
              <div className="aspect-video relative">
                <Image
                  src="/placeholder.svg?height=300&width=400&text=Steel+Tubes"
                  alt="Steel Tubes"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Steel Tubes</h3>
                <p className="text-slate-600 mb-4">
                  High-quality BS EN 39 compliant steel tubes in various lengths from 1m to 6.5m.
                </p>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Hot-dip galvanized finish</li>
                  <li>• 48.3mm outer diameter</li>
                  <li>• Various wall thicknesses</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg">
              <div className="aspect-video relative">
                <Image
                  src="/placeholder.svg?height=300&width=400&text=Clamps+and+Fittings"
                  alt="Clamps and Fittings"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Clamps & Fittings</h3>
                <p className="text-slate-600 mb-4">Comprehensive range of clamps for every connection requirement.</p>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Right angle clamps</li>
                  <li>• Swivel clamps</li>
                  <li>• Sleeve couplers</li>
                  <li>• Base plates & adjustable legs</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg">
              <div className="aspect-video relative">
                <Image
                  src="/placeholder.svg?height=300&width=400&text=Boards+and+Accessories"
                  alt="Boards and Accessories"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Boards & Accessories</h3>
                <p className="text-slate-600 mb-4">Complete range of platforms and safety accessories.</p>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Scaffold boards (various lengths)</li>
                  <li>• Toe boards</li>
                  <li>• Guard rails</li>
                  <li>• Ladder brackets</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="mb-16">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-slate-900 text-center">Tube & Clamp vs System Scaffolding</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold text-slate-900">Feature</th>
                      <th className="text-center py-3 px-4 font-semibold text-orange-600">Tube & Clamp</th>
                      <th className="text-center py-3 px-4 font-semibold text-slate-600">System Scaffolding</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b">
                      <td className="py-3 px-4 font-medium">Flexibility</td>
                      <td className="py-3 px-4 text-center text-green-600">Excellent</td>
                      <td className="py-3 px-4 text-center text-yellow-600">Good</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-4 font-medium">Setup Speed</td>
                      <td className="py-3 px-4 text-center text-yellow-600">Moderate</td>
                      <td className="py-3 px-4 text-center text-green-600">Fast</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-4 font-medium">Cost</td>
                      <td className="py-3 px-4 text-center text-green-600">Lower</td>
                      <td className="py-3 px-4 text-center text-yellow-600">Higher</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-3 px-4 font-medium">Irregular Shapes</td>
                      <td className="py-3 px-4 text-center text-green-600">Excellent</td>
                      <td className="py-3 px-4 text-center text-red-600">Limited</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="bg-slate-900 text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Custom Scaffolding Solutions?</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Our tube and clamp system is perfect for unique projects. Let our experts design the perfect solution for
            your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              Get Custom Quote
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-slate-900 bg-transparent"
            >
              View Installation Guide
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
