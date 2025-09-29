import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Shield, Clock } from "lucide-react"

export default function AboutPage() {
  const stats = [
    { icon: Users, label: "Projects Completed", value: "500+" },
    { icon: Clock, label: "Years Experience", value: "20+" },
    { icon: Award, label: "Safety Certifications", value: "15+" },
    { icon: Shield, label: "Zero Accidents", value: "2023" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 animate-fade-in">About Our Company</h1>
              <p className="text-xl text-slate-300 leading-relaxed">
                For over two decades, we've been the trusted partner for construction professionals across the region,
                providing safe, reliable, and innovative scaffolding solutions.
              </p>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=700"
                alt="Our professional team"
                width={700}
                height={500}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-50 dark:bg-slate-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="text-center border-0 shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-8">
                  <stat.icon className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stat.value}</div>
                  <div className="text-slate-600 dark:text-slate-300">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4 animate-fade-in">
                Our Story
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                Built on a foundation of safety, quality, and customer satisfaction
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 animate-fade-in">
                  Founded on Excellence
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Established in 2003, our company began with a simple mission: to provide the construction industry
                  with the safest, most reliable scaffolding solutions available. What started as a small family
                  business has grown into a regional leader in scaffolding services.
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  Our commitment to innovation and safety has earned us the trust of major construction companies,
                  contractors, and developers throughout the region.
                </p>
              </div>
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="Our work in action"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative order-2 lg:order-1">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="Our facilities"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 animate-fade-in">
                  Our Commitment
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  Safety is not just a priority—it's our core value. Every piece of equipment is regularly inspected,
                  maintained, and certified to meet the highest industry standards. Our team undergoes continuous
                  training to stay current with the latest safety protocols and industry best practices.
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  We believe in building lasting relationships with our clients through exceptional service, competitive
                  pricing, and unwavering reliability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4 animate-fade-in">
              Our Values
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center border-0 shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <Shield className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 animate-fade-in">Safety First</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Every decision we make prioritizes the safety of workers and the public. Zero compromise on safety
                  standards.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <Award className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 animate-fade-in">
                  Quality Excellence
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  We use only the finest materials and maintain the highest standards in all our products and services.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <Users className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 animate-fade-in">
                  Customer Focus
                </h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Our success is measured by our customers' success. We're committed to exceeding expectations every
                  time.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
