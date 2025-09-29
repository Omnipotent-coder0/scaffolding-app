import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, ArrowLeft, Truck, Clock, Shield, Wrench } from "lucide-react"

export default function MobileScaffoldingTowersPage() {
  const specifications = [
    { label: "Platform Height", value: "2m - 12m" },
    { label: "Platform Size", value: "1.35m x 2.5m" },
    { label: "Load Capacity", value: "200 kg/m²" },
    { label: "Wheel Type", value: "125mm swivel castors" },
    { label: "Material", value: "Aluminum alloy" },
    { label: "Setup Time", value: "15-30 minutes" },
  ]

  const applications = [
    "Maintenance work",
    "Painting & decorating",
    "Electrical installations",
    "HVAC servicing",
    "Window cleaning",
    "Light construction tasks",
  ]

  const benefits = [
    {
      icon: Truck,
      title: "Easy Mobility",
      description: "Four-wheel design with brakes allows easy positioning and repositioning around job sites.",
    },
    {
      icon: Clock,
      title: "Quick Setup",
      description: "No tools required for assembly. Can be erected by one person in under 30 minutes.",
    },
    {
      icon: Shield,
      title: "Built-in Safety",
      description: "Integrated guardrails, toe boards, and stabilizers ensure maximum worker protection.",
    },
    {
      icon: Wrench,
      title: "Compact Storage",
      description: "Folds down to minimal space for easy transportation and storage when not in use.",
    },
  ]

  const safetyFeatures = [
    "Automatic guardrail system",
    "Non-slip platform surface",
    "Outrigger stabilizers",
    "Wheel brakes on all castors",
    "Safety harness attachment points",
    "Wind load calculations included",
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
            <Badge className="mb-4 bg-green-100 text-green-800">Mobile Solution</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Mobile Scaffolding Towers</h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Lightweight, portable scaffolding towers perfect for maintenance, repairs, and light construction work.
              Move easily around your site while maintaining the highest safety standards.
            </p>
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              Request Quote
            </Button>
          </div>
          <div className="relative">
            <Image
              src="/placeholder.svg?height=600&width=800&text=Mobile+Scaffolding+Tower"
              alt="Mobile Scaffolding Tower"
              width={800}
              height={600}
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>

        {/* Key Benefits */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Why Choose Mobile Towers?</h2>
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
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Perfect for:</strong> Projects requiring frequent repositioning, indoor work, and situations
                    where traditional scaffolding would be impractical.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Safety Features */}
        <section className="mb-16">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-slate-900 text-center">Comprehensive Safety Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {safetyFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <Shield className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                <h4 className="font-semibold text-orange-800 mb-2">Safety Compliance</h4>
                <p className="text-sm text-orange-700">
                  All mobile towers comply with EN 1004 standards and include comprehensive safety instructions. Regular
                  safety inspections and maintenance schedules are provided with each rental or purchase.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Height Options */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Available Heights</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { height: "2.5m", use: "Low maintenance" },
              { height: "4.2m", use: "Standard access" },
              { height: "6.2m", use: "High access work" },
              { height: "8.2m", use: "Maximum height" },
            ].map((option, index) => (
              <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-orange-600 mb-2">{option.height}</div>
                  <div className="text-slate-600">{option.use}</div>
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Assembly Guide */}
        <section className="mb-16">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-slate-900 text-center">Simple Assembly Process</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { step: "1", title: "Base Setup", desc: "Position base frame and lock wheels" },
                  { step: "2", title: "Build Up", desc: "Add frame sections to desired height" },
                  { step: "3", title: "Platform", desc: "Install platform and guardrails" },
                  { step: "4", title: "Safety Check", desc: "Verify all connections and brakes" },
                ].map((step, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3">
                      {step.step}
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">{step.title}</h4>
                    <p className="text-sm text-slate-600">{step.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="bg-slate-900 text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready for Mobile Access Solutions?</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Perfect for maintenance teams and contractors who need flexible, safe access equipment that moves with their
            work.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              Rent or Buy Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-slate-900 bg-transparent"
            >
              Download User Manual
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
