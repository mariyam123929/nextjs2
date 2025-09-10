

import { recipes } from '@/data/recipes'
import { notFound } from 'next/navigation'

type Props = {
  params: { slug: string }
}

export default function RecipePage({ params }: Props) {
  const recipe = recipes.find(r => r.slug === params.slug)

  if (!recipe) return notFound()

  // Искусственная ошибка
  if (recipe.slug === 'chicken-curry') {
    throw new Error('Ошибка загрузки рецепта!')
  }

  return (
    <div>
      <h1>{recipe.title}</h1>
      <p>{recipe.content}</p>
    </div>
  )
}
