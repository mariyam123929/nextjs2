

import { recipes, categories } from '@/data/recipes'
import RecipeCard from '@/components/RecipeCard'
import CategoryMenu from '@/components/CategoryMenu'

export default function RecipesPage() {
  return (
    <div>
      <h1>Все рецепты</h1>
      <CategoryMenu activeCategory="all" />
      <div className="grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.slug} recipe={recipe} />
        ))}
      </div>
    </div>
  )
}
