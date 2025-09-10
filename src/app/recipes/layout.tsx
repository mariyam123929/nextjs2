

import SearchBar from '@/components/SearchBar'

export default function RecipesLayout({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <SearchBar />
      {children}
    </main>
  )
}
