import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
                <span className="font-bold">L</span>
              </div>
              <span className="text-xl font-semibold">Luxury Estates</span>
            </div>
            <p className="text-white/80 text-sm">Find your dream home with premium real estate expertise.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-white/80 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/listings" className="text-white/80 hover:text-white transition-colors">Listings</Link></li>
              <li><Link href="/about" className="text-white/80 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/testimonials" className="text-white/80 hover:text-white transition-colors">Testimonials</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/80 text-sm">
                <Phone size={16} />
                <a href="tel:+1234567890" className="hover:text-white transition-colors">(123) 456-7890</a>
              </li>
              <li className="flex items-center gap-2 text-white/80 text-sm">
                <Mail size={16} />
                <a href="mailto:hello@luxuryestates.com" className="hover:text-white transition-colors">hello@luxuryestates.com</a>
              </li>
              <li className="flex items-start gap-2 text-white/80 text-sm">
                <MapPin size={16} className="mt-0.5" />
                <span>123 Luxury Ave, Elite City, EC 12345</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold mb-4">Hours</h3>
            <ul className="space-y-2 text-white/80 text-sm">
              <li>Monday - Friday: 9 AM - 6 PM</li>
              <li>Saturday: 10 AM - 4 PM</li>
              <li>Sunday: By appointment</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-white/80 text-sm">
          <p>&copy; 2026 Luxury Estates. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
