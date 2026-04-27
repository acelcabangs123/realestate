import Header from '@/components/header'
import Footer from '@/components/footer'
import Image from 'next/image'
import { Award, Target, Users, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
  const stats = [
    { icon: TrendingUp, label: 'Sales Closed', value: '500+' },
    { icon: Award, label: 'Years Experience', value: '15+' },
    { icon: Users, label: 'Happy Clients', value: '1000+' },
    { icon: Target, label: 'Total Sales', value: '$500M' },
  ]

  const expertise = [
    'Luxury Residential Properties',
    'Waterfront Estates',
    'Investment Properties',
    'New Construction',
    'Historic Homes',
    'Modern Architecture',
    'International Buyers',
    'Property Development',
  ]

  const timeline = [
    {
      year: '2026',
      title: 'Top Agent Recognition',
      description: 'Recognized as one of the top 10 luxury real estate agents nationally',
    },
    {
      year: '2025',
      title: 'Milestone Achievement',
      description: 'Surpassed $500M in total lifetime sales',
    },
    {
      year: '2024',
      title: 'International Expansion',
      description: 'Began specializing in international luxury property transactions',
    },
    {
      year: '2015',
      title: 'Agency Leadership',
      description: 'Promoted to Senior Agent and established luxury division',
    },
    {
      year: '2009',
      title: 'Career Launch',
      description: 'Started real estate career with focus on premium properties',
    },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 bg-white border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">About Alexander Sterling</h1>
            <p className="text-lg text-muted-foreground">
              Your trusted partner in luxury real estate with proven expertise and exceptional service
            </p>
          </div>
        </section>

        {/* Main Story Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="relative rounded-lg overflow-hidden h-96 md:h-full md:min-h-96">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                  alt="Alexander Sterling"
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <span className="text-accent font-semibold text-sm uppercase tracking-widest">Professional Profile</span>
                <h2 className="text-4xl font-bold text-foreground mt-2 mb-6">Passion for Excellence</h2>

                <p className="text-foreground leading-relaxed mb-4">
                  Alexander Sterling stands as a beacon of excellence in the luxury real estate market. With over 15 years of dedicated experience, Alexander has cultivated a reputation for unmatched expertise, personalized service, and remarkable results. His career has been defined by an unwavering commitment to understanding client needs and delivering exceptional value.
                </p>

                <p className="text-foreground leading-relaxed mb-6">
                  Specializing in high-end residential properties, Alexander combines deep market knowledge with innovative marketing strategies. Whether you&apos;re looking to buy, sell, or invest in premium real estate, his strategic approach and attention to detail ensure optimal outcomes.
                </p>

                <p className="text-foreground leading-relaxed">
                  Beyond transactions, Alexander is passionate about building long-term relationships with clients. His holistic approach to real estate ensures that each client receives guidance tailored to their unique circumstances and aspirations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, idx) => {
                const Icon = stat.icon
                return (
                  <div key={idx} className="text-center">
                    <Icon size={40} className="mx-auto mb-4 text-accent" />
                    <div className="text-4xl font-bold mb-2">{stat.value}</div>
                    <div className="text-white/80 text-sm">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Expertise Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-accent font-semibold text-sm uppercase tracking-widest">Areas of Specialization</span>
              <h2 className="text-4xl font-bold text-foreground mt-2 mb-4">Diverse Expertise</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive knowledge across all luxury property categories
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {expertise.map((item, idx) => (
                <div key={idx} className="p-6 bg-muted rounded-lg border border-border hover:border-accent transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <h3 className="font-semibold text-foreground">{item}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-accent font-semibold text-sm uppercase tracking-widest">Journey</span>
              <h2 className="text-4xl font-bold text-foreground mt-2 mb-4">Career Highlights</h2>
            </div>

            <div className="max-w-3xl mx-auto">
              {timeline.map((item, idx) => (
                <div key={idx} className="flex gap-6 mb-8 last:mb-0">
                  {/* Timeline Dot */}
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-accent rounded-full" />
                    {idx < timeline.length - 1 && (
                      <div className="w-1 h-20 bg-border my-2" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-8">
                    <div className="text-accent font-bold text-lg">{item.year}</div>
                    <h3 className="text-xl font-semibold text-foreground mt-1 mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">Ready to Work Together?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Schedule a personalized consultation and discover how Alexander can help you achieve your real estate goals.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all"
            >
              Schedule Consultation
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
