import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">Contact Us</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Ready to discuss your scaffolding needs? Get in touch with our team for a free consultation and quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="shadow-lg transition-all duration-300 hover:shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl text-slate-900 dark:text-white">Send Us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="Your Company Name" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="projectType">Project Type</Label>
                  <Input id="projectType" placeholder="e.g., Commercial Building, Residential, Industrial" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project requirements, timeline, and any specific needs..."
                    rows={5}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-orange-600 hover:bg-orange-700">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="shadow-lg transition-all duration-300 hover:shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-900 dark:text-white">Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-orange-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">Phone</h3>
                    <p className="text-slate-600 dark:text-slate-300">(555) 123-4567</p>
                    <p className="text-slate-600 dark:text-slate-300">(555) 123-4568</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-orange-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">Email</h3>
                    <p className="text-slate-600 dark:text-slate-300">info@scaffoldingpro.com</p>
                    <p className="text-slate-600 dark:text-slate-300">quotes@scaffoldingpro.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-orange-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">Address</h3>
                    <p className="text-slate-600 dark:text-slate-300">
                      1234 Industrial Drive
                      <br />
                      Construction City, CC 12345
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-orange-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">Business Hours</h3>
                    <p className="text-slate-600 dark:text-slate-300">
                      Monday - Friday: 7:00 AM - 6:00 PM
                      <br />
                      Saturday: 8:00 AM - 4:00 PM
                      <br />
                      Sunday: Emergency calls only
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg bg-orange-600 text-white transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Emergency Services</h3>
                <p className="mb-4">
                  Need urgent scaffolding support? We offer 24/7 emergency services for critical situations.
                </p>
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white dark:bg-slate-700 text-orange-600 hover:bg-slate-100"
                >
                  Call Emergency Line: (555) 911-SCAFFOLD
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-20">
          <Card className="shadow-lg transition-all duration-300 hover:shadow-xl">
            <CardContent className="p-0">
              <div className="bg-slate-200 dark:bg-slate-700 h-96 rounded-lg flex items-center justify-center transition-colors duration-300">
                <div className="text-center text-slate-600 dark:text-white">
                  <MapPin className="h-12 w-12 mx-auto mb-4" />
                  <p className="text-lg font-semibold">Interactive Map</p>
                  <p>1234 Industrial Drive, Construction City, CC 12345</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
