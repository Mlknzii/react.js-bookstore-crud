import { Link } from "react-router";
function Navbar() {
  return (
    <nav className=" border-b border-gray-300 text-gray-800 p-4 flex justify-start gap-4">
      <Link to="/">Home</Link>
      <Link to="/books">Books</Link>
    </nav>
  );
}

export default Navbar;
