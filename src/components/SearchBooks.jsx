import { Search } from "lucide-react";
function SearchBooks() {
  return (
    <div className=" my-5 p-2 flex items-center gap-2 border rounded-md">
      <Search />
      <input placeholder="Search" className=" w-full outline-0" type="text" />
    </div>
  );
}

export default SearchBooks;
