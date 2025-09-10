
'use client'
import Link from 'next/link'
import { categories } from '@/data/recipes'
import { usePathname } from 'next/navigation'

export default function CategoryMenu({ activeCategory }: { activeCategory: string }) {
  return (
    <div>
      {categories.map(cat => {
        const href = cat === 'all' ? '/recipes' : `/recipes/category/${cat}`
        const isActive = activeCategory === cat

        return (
          <Link key={cat} href={href}>
            <button style={{ fontWeight: isActive ? 'bold' : 'normal' }}>
              {cat}
            </button>
          </Link>
        )
      })}
    </div>
  )
}
