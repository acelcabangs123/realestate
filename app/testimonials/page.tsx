'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import TestimonialCard from '@/components/testimonial-card'
import { useState } from 'react'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Anderson',
    role: 'Property Buyer',
    content: 'The service was exceptional. Found our dream home in just two weeks. Alexander&apos;s attention to detail and market knowledge were invaluable throughout the process.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    category: 'buyer',
  },
  {
    name: 'Michael Chen',
    role: 'Real Estate Investor',
    content: 'Professional, knowledgeable, and results-driven. Best agent in the business. Alexander helped me build a portfolio of premium properties with excellent ROI.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    category: 'investor',
  },
  {
    name: 'Jennifer Martinez',
    role: 'Home Seller',
    content: 'Sold my property for above asking price. The marketing strategy was brilliant! Alexander&apos;s team made the entire process smooth and stress-free.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    category: 'seller',
  },
  {
    name: 'David Thompson',
    role: 'Luxury Home Buyer',
    content: 'Alexander guided us through a $5M transaction with ease. His international contacts and expertise in high-end properties are unmatched. Highly recommended!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
    category: 'buyer',
  },
  {
    name: 'Lisa Wang',
    role: 'Corporate Relocation',
    content: 'Outstanding service from start to finish. Alexander found the perfect home for our executive relocation. His professionalism and responsiveness were exceptional.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    category: 'buyer',
  },
  {
    name: 'James Richardson',
    role: 'Property Developer',
    content: 'Alexander&apos;s market insights have been invaluable for our development projects. His ability to identify emerging luxury markets is remarkable.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507979591622-f86db002f126?w=100&q=80',
    category: 'investor',
  },
  {
    name: 'Victoria Sterling',
    role: 'Estate Sale Specialist',
    content: 'Working with Alexander on my family estate was a wonderful experience. He understood the emotional value and market potential perfectly.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    category: 'seller',
  },
  {
    name: 'Robert Jackson',
    role: 'International Buyer',
    content: 'As an international buyer, I appreciated Alexander&apos;s cultural understanding and legal expertise. He made investing in US real estate seamless.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    category: 'investor',
  },
  {
    name: 'Amanda Pierce',
    role: 'Home Buyer',
    content: 'Alexander made the home buying experience enjoyable. His honest advice saved us from making costly mistakes. Best decision to work with him!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    category: 'buyer',
  },
]

const categories = [
  { id: 'all', label: 'All Reviews' },
  { id: 'buyer', label: 'Buyers' },
  { id: 'seller', label: 'Sellers' },
  { id: 'investor', label: 'Investors' },
]

export default function TestimonialsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredTestimonials = selectedCategory === 'all'
    ? testimonials
    : testimonials.filter(t => t.category === selectedCategory)

  const averageRating = (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 bg-white border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">Client Testimonials</h1>
            <p className="text-lg text-muted-foreground">
              Real stories from satisfied clients who found success with our expert guidance
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-white border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="fill-accent text-accent" />
                  ))}
                </div>
                <div className="text-4xl font-bold text-foreground">{averageRating}</div>
                <p className="text-muted-foreground">Average Rating</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-foreground">{testimonials.length}</div>
                <p className="text-muted-foreground">Verified Reviews</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-foreground">100%</div>
                <p className="text-muted-foreground">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 bg-white border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary text-white'
                      : 'bg-muted text-foreground hover:bg-border'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTestimonials.map((testimonial, idx) => (
                <TestimonialCard key={idx} {...testimonial} />
              ))}
            </div>

            {filteredTestimonials.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">No testimonials found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">Ready to Join Our Family of Satisfied Clients?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let Alexander help you achieve your real estate goals with the same expertise and dedication our clients trust.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all"
            >
              Schedule Your Consultation
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
