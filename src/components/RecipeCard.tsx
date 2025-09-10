

import Link from 'next/link'
import { Recipe } from '@/data/recipes'

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <div className="card">
      <Link href={`/recipes/${recipe.slug}`}>
        <h3>{recipe.title}</h3>
      </Link>
      <p>Категория: {recipe.category}</p>
    </div>
  )
}
