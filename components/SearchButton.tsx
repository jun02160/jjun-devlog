import { Search } from 'lucide-react'

interface SearchButtonProps {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const SearchButton = ({ setOpen }: SearchButtonProps) => {
  return (
    <button
      aria-label="Search"
      onClick={() => setOpen(true)}
      className="mr-1 ml-1 rounded-sm p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      <Search className="h-6 w-6 text-gray-900 dark:text-gray-100" />
    </button>
  )
}

export default SearchButton
