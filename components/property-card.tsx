import Image from 'next/image'
import { Bed, Bath, Ruler } from 'lucide-react'
import Link from 'next/link'

interface PropertyCardProps {
  id: string
  image: string
  title: string
  price: number
  location: string
  beds: number
  baths: number
  sqft: number
  featured?: boolean
}

export default function PropertyCard({
  id,
  image,
  title,
  price,
  location,
  beds,
  baths,
  sqft,
  featured = false,
}: PropertyCardProps) {
  return (
    <Link href={`/listings?id=${id}`}>
      <div className={`group cursor-pointer transition-all duration-300 ${featured ? 'md:col-span-2' : ''}`}>
        {/* Image Container */}
        <div className="relative overflow-hidden rounded-lg bg-muted h-64 md:h-72">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {featured && (
            <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-4 py-1.5 rounded-full text-xs font-semibold">
              Featured
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>

        {/* Content */}
        <div className="mt-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground">{location}</p>
            </div>
          </div>

          <div className="text-2xl font-bold text-primary mb-4">
            ${(price / 1000000).toFixed(1)}M
          </div>

          {/* Features */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-border pt-4">
            <div className="flex items-center gap-1">
              <Bed size={16} className="text-accent" />
              <span>{beds} Beds</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath size={16} className="text-accent" />
              <span>{baths} Baths</span>
            </div>
            <div className="flex items-center gap-1">
              <Ruler size={16} className="text-accent" />
              <span>{sqft.toLocaleString()} sqft</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
