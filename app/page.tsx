import Header from '@/components/header'
import Footer from '@/components/footer'
import PropertyCard from '@/components/property-card'
import TestimonialCard from '@/components/testimonial-card'
import Link from 'next/link'
import { ArrowRight, Shield, Clock, Award } from 'lucide-react'
import Image from 'next/image'

const featuredProperties = [
  {
    id: '1',
    image: '/modern-villa.jpg',
    title: 'Modern Waterfront Villa',
    price: 4500000,
    location: 'Miami Beach, FL',
    beds: 5,
    baths: 4,
    sqft: 6500,
    featured: true,
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    title: 'Contemporary Glass House',
    price: 3200000,
    location: 'Malibu, CA',
    beds: 4,
    baths: 3,
    sqft: 5200,
  },
  {
    id: '3',
    image: '/estate-mansion.jpg',
    title: 'Classic Estate Mansion',
    price: 2800000,
    location: 'Beverly Hills, CA',
    beds: 6,
    baths: 5,
    sqft: 7800,
  },
]

const testimonials = [
  {
    name: 'Sarah Anderson',
    role: 'Property Buyer',
    content: 'The service was exceptional. Found our dream home in just two weeks. Highly recommended!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
  },
  {
    name: 'Michael Chen',
    role: 'Real Estate Investor',
    content: 'Professional, knowledgeable, and results-driven. Best agent in the business.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
  },
  {
    name: 'Jennifer Martinez',
    role: 'Home Seller',
    content: 'Sold my property for above asking price. The marketing strategy was brilliant!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 pb-20">
          <div className="absolute inset-0 z-0">
            <Image
              src="/hero-background.jpg"
              alt="Luxury home background"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
            <div className="max-w-2xl">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
                Find Your Dream Home
              </h1>
              <p className="text-xl sm:text-2xl mb-8 text-white/90">
                Premium real estate solutions for the discerning buyer. Discover luxury properties curated just for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/listings"
                  className="px-8 py-4 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 text-lg"
                >
                  Explore Listings <ArrowRight size={20} />
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-white/20 text-white rounded-lg font-semibold hover:bg-white/30 transition-all backdrop-blur-sm border border-white/30 text-lg"
                >
                  Schedule Consultation
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Listings */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-accent font-semibold text-sm uppercase tracking-widest">Our Collections</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mt-2 mb-4">Featured Properties</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our hand-picked selection of luxury properties that define elegance and sophistication.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} {...property} />
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/listings"
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all"
              >
                View All Properties <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Agent Profile Section */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="relative rounded-lg overflow-hidden h-96 md:h-full md:min-h-96">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80"
                  alt="Premium Real Estate Agent"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div>
                <span className="text-accent font-semibold text-sm uppercase tracking-widest">Meet Your Agent</span>
                <h2 className="text-4xl font-bold text-foreground mt-2 mb-4">Alexander Sterling</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  With over 15 years of experience in luxury real estate, Alexander Sterling has successfully closed over $500M in high-end property transactions. His expertise, dedication, and personalized approach have earned him a reputation as one of the most trusted agents in the industry.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex gap-3">
                    <Award className="text-accent flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-foreground">Award-Winning</h3>
                      <p className="text-sm text-muted-foreground">Multiple awards for excellence in luxury real estate</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Shield className="text-accent flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-foreground">Trusted Professional</h3>
                      <p className="text-sm text-muted-foreground">Certified and insured with impeccable integrity</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock className="text-accent flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="font-semibold text-foreground">24/7 Availability</h3>
                      <p className="text-sm text-muted-foreground">Always ready to assist with your real estate needs</p>
                    </div>
                  </div>
                </div>

                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all"
                >
                  Learn More About Me <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-accent font-semibold text-sm uppercase tracking-widest">Success Stories</span>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mt-2 mb-4">What Clients Say</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Hear from satisfied clients who found their perfect home with our expert guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {testimonials.map((testimonial, idx) => (
                <TestimonialCard key={idx} {...testimonial} />
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/testimonials"
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all"
              >
                Read More Testimonials <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Lead Capture Form */}
        <section className="py-20 bg-primary text-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">Ready to Start Your Journey?</h2>
              <p className="text-xl text-white/80">
                Get a personalized consultation from our expert agent.
              </p>
            </div>

            <form className="space-y-4 bg-white/10 backdrop-blur-sm p-8 rounded-lg border border-white/20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder:text-white/70 focus:outline-none focus:border-accent focus:bg-white/30 transition-colors"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder:text-white/70 focus:outline-none focus:border-accent focus:bg-white/30 transition-colors"
                  required
                />
              </div>
              <input
                type="tel"
                placeholder="Your Phone"
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder:text-white/70 focus:outline-none focus:border-accent focus:bg-white/30 transition-colors"
                required
              />
              <textarea
                placeholder="Tell us about your dream home..."
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder:text-white/70 focus:outline-none focus:border-accent focus:bg-white/30 transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-opacity-90 transition-all"
              >
                Schedule Free Consultation
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
