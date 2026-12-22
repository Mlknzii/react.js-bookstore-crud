import { Search } from "lucide-react";

function SearchBooks({ searchQuery, setSearchQuery }) {
  return (
    <div className=" my-5 flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 shadow-md">
      <Search className="text-gray-500" />
      <input
        className="w-full outline-none"
        type="text"
        placeholder="Search books..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}

export default SearchBooks;
