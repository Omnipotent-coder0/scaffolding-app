import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, ArrowLeft, Building, Shield, Zap, Award } from "lucide-react"

export default function SuspendedScaffoldingPage() {
  const specifications = [
    { label: "Working Load", value: "300 kg/m²" },
    { label: "Platform Width", value: "0.6m - 2.0m" },
    { label: "Maximum Height", value: "300+ meters" },
    { label: "Hoist Speed", value: "8-12 m/min" },
    { label: "Power Supply", value: "380V/50Hz" },
    { label: "Safety Factor", value: "10:1 minimum" },
  ]

  const applications = [
    "High-rise construction",
    "Building maintenance",
    "Window installation",
    "Facade cleaning",
    "Exterior renovations",
    "Industrial inspections",
  ]

  const benefits = [
    {
      icon: Building,
      title: "Height Access",
      description: "Reach extreme heights safely and efficiently, perfect for skyscrapers and tall structures.",
    },
    {
      icon: Shield,
      title: "Advanced Safety",
      description: "Multiple safety systems including emergency brakes, overload protection, and backup power.",
    },
    {
      icon: Zap,
      title: "Efficient Operation",
      description: "Powered hoisting systems allow quick vertical movement, saving time and labor costs.",
    },
    {
      icon: Award,
      title: "Professional Grade",
      description: "Engineered to the highest standards for commercial and industrial applications.",
    },
  ]

  const safetyFeatures = [
    "Automatic emergency braking system",
    "Overload protection sensors",
    "Backup power supply",
    "Fall arrest harness points",
    "Wind speed monitoring",
    "Regular safety inspections",
    "Certified operators required",
    "Emergency communication system",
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
            <Badge className="mb-4 bg-purple-100 text-purple-800">High-Rise Specialist</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">Suspended Scaffolding</h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Professional suspended scaffolding systems for high-rise construction and maintenance. Engineered for
              extreme heights with uncompromising safety and reliability.
            </p>
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              Request Quote
            </Button>
          </div>
          <div className="relative">
            <Image
              src="/placeholder.svg?height=600&width=800&text=Suspended+Scaffolding+System"
              alt="Suspended Scaffolding System"
              width={800}
              height={600}
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>

        {/* Key Benefits */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Why Choose Suspended Systems?</h2>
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
                <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-purple-800">
                    <strong>Specialized Use:</strong> Suspended scaffolding requires certified operators and specialized
                    training. We provide complete installation, operation, and maintenance services.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Safety Systems */}
        <section className="mb-16">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-slate-900 text-center">Advanced Safety Systems</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {safetyFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <Shield className="h-5 w-5 text-red-600 flex-shrink-0" />
                    <span className="text-slate-700 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-6 bg-red-50 rounded-lg border border-red-200">
                <h4 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Critical Safety Notice
                </h4>
                <p className="text-sm text-red-700">
                  Suspended scaffolding systems require specialized training, certification, and regular inspections.
                  All installations must be performed by certified professionals and comply with local safety
                  regulations.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* System Types */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">System Types Available</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="overflow-hidden shadow-lg">
              <div className="aspect-video relative">
                <Image
                  src="/placeholder.svg?height=300&width=400&text=Single+Point+Suspension"
                  alt="Single Point Suspension"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Single Point Suspension</h3>
                <p className="text-slate-600 mb-4">
                  Ideal for maintenance work and light construction tasks on building facades.
                </p>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Platform width: 0.6m - 1.0m</li>
                  <li>• Working load: 200 kg/m²</li>
                  <li>• Quick deployment</li>
                  <li>• Minimal roof impact</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg">
              <div className="aspect-video relative">
                <Image
                  src="/placeholder.svg?height=300&width=400&text=Multi+Point+Suspension"
                  alt="Multi Point Suspension"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Multi-Point Suspension</h3>
                <p className="text-slate-600 mb-4">
                  Heavy-duty systems for construction and major renovation projects.
                </p>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Platform width: up to 2.0m</li>
                  <li>• Working load: 300 kg/m²</li>
                  <li>• Multiple workers</li>
                  <li>• Material handling capability</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg">
              <div className="aspect-video relative">
                <Image
                  src="/placeholder.svg?height=300&width=400&text=Mast+Climbing+Platform"
                  alt="Mast Climbing Platform"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Mast Climbing Platform</h3>
                <p className="text-slate-600 mb-4">
                  Self-climbing platforms for continuous vertical access during construction.
                </p>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• Large platform areas</li>
                  <li>• Self-climbing capability</li>
                  <li>• High material capacity</li>
                  <li>• Extended height range</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Certification & Training */}
        <section className="mb-16">
          <Card className="shadow-lg bg-gradient-to-r from-slate-900 to-slate-800 text-white">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Professional Services Included</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span>Complete system design and engineering</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span>Professional installation and commissioning</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span>Operator training and certification</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span>24/7 technical support</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span>Regular safety inspections</span>
                    </li>
                  </ul>
                </div>
                <div className="text-center">
                  <Award className="h-16 w-16 text-orange-400 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold mb-2">Certified Excellence</h4>
                  <p className="text-slate-300">
                    All our suspended scaffolding systems are installed and maintained by certified professionals with
                    extensive high-rise experience.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="bg-slate-900 text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Need High-Rise Access Solutions?</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Our suspended scaffolding experts will design and install the perfect system for your high-rise project.
            Safety and reliability guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
              Schedule Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-slate-900 bg-transparent"
            >
              Download Safety Manual
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
