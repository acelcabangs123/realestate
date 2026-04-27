'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import PropertyCard from '@/components/property-card'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const allProperties = [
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
  {
    id: '4',
    image: '/penthouse.jpg',
    title: 'Luxury Penthouse Suite',
    price: 5200000,
    location: 'New York, NY',
    beds: 4,
    baths: 4,
    sqft: 5500,
  },
  {
    id: '5',
    image: '/minimalist-home.jpg',
    title: 'Modern Minimalist Home',
    price: 2200000,
    location: 'Austin, TX',
    beds: 3,
    baths: 3,
    sqft: 4200,
  },
  {
    id: '6',
    image: '/mediterranean-villa.jpg',
    title: 'Mediterranean Villa',
    price: 3800000,
    location: 'San Diego, CA',
    beds: 5,
    baths: 4,
    sqft: 6200,
  },
  {
    id: '7',
    image: '/historic-manor.jpg',
    title: 'Historic Manor House',
    price: 2500000,
    location: 'Boston, MA',
    beds: 7,
    baths: 5,
    sqft: 8500,
  },
  {
    id: '8',
    image: '/urban-loft.jpg',
    title: 'Urban Loft Apartment',
    price: 1800000,
    location: 'Chicago, IL',
    beds: 3,
    baths: 2,
    sqft: 3200,
  },
]

export default function ListingsPage() {
  const [selectedLocation, setSelectedLocation] = useState<string>('all')
  const [selectedBeds, setSelectedBeds] = useState<string>('all')
  const [priceRange, setPriceRange] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('featured')

  // Filter properties
  let filteredProperties = allProperties

  if (selectedLocation !== 'all') {
    filteredProperties = filteredProperties.filter(p => p.location.includes(selectedLocation))
  }

  if (selectedBeds !== 'all') {
    const beds = parseInt(selectedBeds)
    filteredProperties = filteredProperties.filter(p => p.beds >= beds)
  }

  if (priceRange !== 'all') {
    const [min, max] = priceRange.split('-').map(Number)
    filteredProperties = filteredProperties.filter(p => p.price >= min && p.price <= max)
  }

  // Sort properties
  if (sortBy === 'price-low') {
    filteredProperties.sort((a, b) => a.price - b.price)
  } else if (sortBy === 'price-high') {
    filteredProperties.sort((a, b) => b.price - a.price)
  } else if (sortBy === 'featured') {
    filteredProperties.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
  }

  const locations = ['Miami Beach, FL', 'Malibu, CA', 'Beverly Hills, CA', 'New York, NY', 'Austin, TX', 'San Diego, CA', 'Boston, MA', 'Chicago, IL']
  const uniqueLocations = [...new Set(allProperties.map(p => p.location.split(',')[1].trim()))]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 bg-white border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">Our Listings</h1>
            <p className="text-lg text-muted-foreground">
              Browse our exclusive collection of premium properties
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <aside className="lg:col-span-1">
                <div className="bg-white p-6 rounded-lg border border-border sticky top-24">
                  <h2 className="text-lg font-semibold text-foreground mb-6">Filters</h2>

                  {/* Location Filter */}
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-foreground mb-2">Location</label>
                    <div className="relative">
                      <select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        className="w-full px-4 py-2 bg-muted text-foreground rounded-lg appearance-none cursor-pointer text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <option value="all">All Locations</option>
                        {uniqueLocations.map(loc => (
                          <option key={loc} value={loc}>{loc}</option>
                        ))}
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>

                  {/* Bedrooms Filter */}
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-foreground mb-2">Bedrooms</label>
                    <div className="relative">
                      <select
                        value={selectedBeds}
                        onChange={(e) => setSelectedBeds(e.target.value)}
                        className="w-full px-4 py-2 bg-muted text-foreground rounded-lg appearance-none cursor-pointer text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <option value="all">Any</option>
                        <option value="3">3+</option>
                        <option value="4">4+</option>
                        <option value="5">5+</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>

                  {/* Price Range Filter */}
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-foreground mb-2">Price Range</label>
                    <div className="relative">
                      <select
                        value={priceRange}
                        onChange={(e) => setPriceRange(e.target.value)}
                        className="w-full px-4 py-2 bg-muted text-foreground rounded-lg appearance-none cursor-pointer text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <option value="all">Any Price</option>
                        <option value="0-2000000">Under $2M</option>
                        <option value="2000000-3500000">$2M - $3.5M</option>
                        <option value="3500000-5000000">$3.5M - $5M</option>
                        <option value="5000000-99999999">$5M+</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>

                  {/* Sort By */}
                  <div className="mb-6 pt-6 border-t border-border">
                    <label className="block text-sm font-semibold text-foreground mb-2">Sort By</label>
                    <div className="relative">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full px-4 py-2 bg-muted text-foreground rounded-lg appearance-none cursor-pointer text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <option value="featured">Featured</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>

                  {/* Reset Filters */}
                  <button
                    onClick={() => {
                      setSelectedLocation('all')
                      setSelectedBeds('all')
                      setPriceRange('all')
                      setSortBy('featured')
                    }}
                    className="w-full px-4 py-2 bg-muted text-foreground rounded-lg text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              </aside>

              {/* Properties Grid */}
              <div className="lg:col-span-3">
                <div className="mb-6 flex items-center justify-between">
                  <p className="text-muted-foreground">
                    Showing <span className="font-semibold text-foreground">{filteredProperties.length}</span> properties
                  </p>
                </div>

                {filteredProperties.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredProperties.map((property) => (
                      <PropertyCard key={property.id} {...property} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-lg text-muted-foreground">
                      No properties found matching your criteria.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
