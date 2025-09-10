
export type Recipe = {
    slug: string
    title: string
    category: string
    content: string
  }
  

  
  export const recipes: Recipe[] = [
    {
      slug: 'spaghetti-carbonara',
      title: 'Spaghetti Carbonara',
      category: 'pasta',
      content: 'Простой рецепт пасты карбонара...'
    },
    {
      slug: 'chicken-curry',
      title: 'Chicken Curry',
      category: 'meat',
      content: 'Острый куриный карри...'
    },
    {
      slug: 'vegetable-soup',
      title: 'Vegetable Soup',
      category: 'soup',
      content: 'Лёгкий овощной суп...'
    },
    {
      slug: 'pasta-pesto',
      title: 'Pasta Pesto',
      category: 'pasta',
      content: 'Паста с соусом песто...'
    }
  ]
  
  export const categories = ['all', 'pasta', 'meat', 'soup']
  