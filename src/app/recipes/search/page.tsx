

import SearchBar from '@/components/SearchBar'
import SearchResults from './SearchResults'

type Props = {
  searchParams: { query?: string }
}

export default function SearchPage({ searchParams }: Props) {
  const query = searchParams.query || '' // ← безопасно, всегда строка

  return (
    <div>
      <SearchBar />
      <SearchResults query={query} />
    </div>
  )
}
