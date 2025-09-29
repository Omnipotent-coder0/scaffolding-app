import Link from "next/link"
import { HardHat, Phone, Mail, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white transition-colors duration-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <HardHat className="h-8 w-8 text-orange-600 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-xl font-bold">ScaffoldPro</span>
            </Link>
            <p className="text-slate-300">
              Professional scaffolding solutions for construction projects of all sizes. Safety, quality, and
              reliability you can trust.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/home" className="block text-slate-300 hover:text-white transition-colors duration-200">
                Home
              </Link>
              <Link href="/products" className="block text-slate-300 hover:text-white transition-colors duration-200">
                Products
              </Link>
              <Link href="/about" className="block text-slate-300 hover:text-white transition-colors duration-200">
                About Us
              </Link>
              <Link href="/contact" className="block text-slate-300 hover:text-white transition-colors duration-200">
                Contact
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <div className="space-y-2 text-slate-300">
              <p className="hover:text-white transition-colors duration-200 cursor-pointer">System Scaffolding</p>
              <p className="hover:text-white transition-colors duration-200 cursor-pointer">Tube & Clamp</p>
              <p className="hover:text-white transition-colors duration-200 cursor-pointer">Mobile Towers</p>
              <p className="hover:text-white transition-colors duration-200 cursor-pointer">Suspended Systems</p>
              <p className="hover:text-white transition-colors duration-200 cursor-pointer">Custom Solutions</p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 group">
                <Phone className="h-4 w-4 text-orange-600 group-hover:scale-110 transition-transform duration-200" />
                <span className="text-slate-300 group-hover:text-white transition-colors duration-200">
                  (555) 123-4567
                </span>
              </div>
              <div className="flex items-center gap-2 group">
                <Mail className="h-4 w-4 text-orange-600 group-hover:scale-110 transition-transform duration-200" />
                <span className="text-slate-300 group-hover:text-white transition-colors duration-200">
                  info@scaffoldpro.com
                </span>
              </div>
              <div className="flex items-start gap-2 group">
                <MapPin className="h-4 w-4 text-orange-600 mt-1 group-hover:scale-110 transition-transform duration-200" />
                <span className="text-slate-300 group-hover:text-white transition-colors duration-200">
                  1234 Industrial Drive
                  <br />
                  Construction City, CC 12345
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-300">
          <p>&copy; 2024 ScaffoldPro. All rights reserved. | Professional Scaffolding Solutions</p>
        </div>
      </div>
    </footer>
  )
}
