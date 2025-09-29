import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ProductsPage() {
  const products = [
    {
      name: "System Scaffolding",
      slug: "system-scaffolding",
      description: "Modular scaffolding system perfect for complex construction projects",
      features: ["Quick assembly", "High load capacity", "Versatile configurations", "Weather resistant"],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      name: "Tube & Clamp Scaffolding",
      slug: "tube-clamp-scaffolding",
      description: "Traditional scaffolding solution offering maximum flexibility",
      features: ["Custom configurations", "Easy adjustments", "Cost-effective", "Proven reliability"],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      name: "Mobile Scaffolding Towers",
      slug: "mobile-scaffolding-towers",
      description: "Portable scaffolding towers for maintenance and light construction work",
      features: ["Easy mobility", "Quick setup", "Compact storage", "Safety guardrails"],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      name: "Suspended Scaffolding",
      slug: "suspended-scaffolding",
      description: "Specialized scaffolding for high-rise building maintenance and construction",
      features: ["Height accessibility", "Secure suspension", "Professional grade", "Safety certified"],
      image: "/placeholder.svg?height=400&width=600",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4 py-16 animate-fade-in">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Our Scaffolding Products
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Discover our comprehensive range of professional scaffolding solutions designed to meet the demands of
            modern construction projects.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {products.map((product, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="aspect-video relative">
                <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900 dark:text-white">{product.name}</CardTitle>
                <p className="text-slate-600 dark:text-slate-300">{product.description}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-900 dark:text-white">Key Features:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {product.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2 group">
                        <CheckCircle className="h-4 w-4 text-green-600 group-hover:scale-110 transition-transform duration-300" />
                        <span className="text-sm text-slate-600 dark:text-slate-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Button asChild className="bg-orange-600 hover:bg-orange-700">
                      <Link href={`/products/${product.slug}`}>Learn More</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 bg-white dark:bg-slate-700 rounded-lg p-8 shadow-lg transition-colors duration-300">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Custom Solutions Available</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
              Need something specific? We can design and manufacture custom scaffolding solutions tailored to your
              unique project requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Badge variant="secondary" className="px-4 py-2">
                Custom Design
              </Badge>
              <Badge variant="secondary" className="px-4 py-2">
                Engineering Support
              </Badge>
              <Badge variant="secondary" className="px-4 py-2">
                Installation Service
              </Badge>
              <Badge variant="secondary" className="px-4 py-2">
                Maintenance Plans
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
