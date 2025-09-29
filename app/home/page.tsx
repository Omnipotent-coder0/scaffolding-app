import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Shield, Users, Award, Phone, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function HomePage() {
  const services = [
    {
      title: "System Scaffolding",
      description: "Modular scaffolding systems for complex construction projects",
      image: "/placeholder.svg?height=300&width=400&text=System+Scaffolding",
      link: "/products/system-scaffolding",
    },
    {
      title: "Tube & Clamp",
      description: "Traditional scaffolding offering maximum flexibility",
      image: "/placeholder.svg?height=300&width=400&text=Tube+Clamp",
      link: "/products/tube-clamp-scaffolding",
    },
    {
      title: "Mobile Towers",
      description: "Portable scaffolding towers for maintenance work",
      image: "/placeholder.svg?height=300&width=400&text=Mobile+Towers",
      link: "/products/mobile-scaffolding-towers",
    },
    {
      title: "Suspended Systems",
      description: "Specialized scaffolding for high-rise buildings",
      image: "/placeholder.svg?height=300&width=400&text=Suspended+Systems",
      link: "/products/suspended-scaffolding",
    },
  ]

  const testimonials = [
    {
      name: "John Smith",
      company: "ABC Construction",
      text: "Outstanding service and quality. Their scaffolding solutions helped us complete our project ahead of schedule.",
      rating: 5,
    },
    {
      name: "Sarah Johnson",
      company: "Metro Builders",
      text: "Professional team, excellent safety standards, and competitive pricing. Highly recommended!",
      rating: 5,
    },
    {
      name: "Mike Davis",
      company: "City Contractors",
      text: "Been using their services for 5 years. Always reliable, always safe, always on time.",
      rating: 5,
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-in-left">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">Your Trusted Scaffolding Partner</h1>
                <p className="text-xl text-slate-300 leading-relaxed">
                  From small residential projects to major commercial developments, we provide comprehensive scaffolding
                  solutions that prioritize safety, efficiency, and reliability.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700 group">
                  <Link href="/products">
                    View Our Products{" "}
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-slate-900 bg-transparent"
                >
                  <Link href="/contact">Get Quote</Link>
                </Button>
              </div>
            </div>
            <div className="relative animate-slide-in-right">
              <Image
                src="/placeholder.svg?height=600&width=800&text=Professional+Scaffolding"
                alt="Professional scaffolding installation"
                width={800}
                height={600}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Why Choose Our Scaffolding?
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              We deliver excellence in every project with our commitment to safety, quality, and professional service.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Safety First",
                description:
                  "All our scaffolding systems meet and exceed industry safety standards with regular inspections and certifications.",
              },
              {
                icon: Users,
                title: "Expert Team",
                description:
                  "Our certified professionals have decades of experience in scaffolding installation and maintenance.",
              },
              {
                icon: Award,
                title: "Quality Materials",
                description:
                  "We use only premium-grade materials that ensure durability and reliability for your construction projects.",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white dark:bg-slate-700 group"
              >
                <CardContent className="p-8 text-center">
                  <feature.icon className="h-12 w-12 text-orange-600 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-semibold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Our Scaffolding Solutions
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Comprehensive range of scaffolding systems designed for every construction need
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white dark:bg-slate-800 group"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{service.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">{service.description}</p>
                  <Button asChild variant="outline" size="sm" className="group bg-transparent">
                    <Link href={service.link}>
                      Learn More <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">What Our Clients Say</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Trusted by construction professionals across the region
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white dark:bg-slate-700"
              >
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 mb-6 italic">"{testimonial.text}"</p>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">{testimonial.name}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{testimonial.company}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 text-orange-100">Contact us today for a free consultation and quote</p>
          <Button asChild size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-slate-100 group">
            <Link href="/contact">
              <Phone className="mr-2 h-4 w-4" />
              Contact Us Now
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
