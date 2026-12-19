import { useState } from "react";
import SearchBooks from "./components/SearchBooks";
import { ShoppingBag, Trash, Pencil } from "lucide-react";

function App() {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Start with why",
      author: "Simon Sinek",
      price: 80.0,
      quantity: 13,
    },
    {
      id: 2,
      title: "But how do it know",
      author: "J. Clark Scott",
      price: 59.9,
      quantity: 22,
    },
    {
      id: 3,
      title: "Clean Code",
      author: "Robert Cecil Martin",
      price: 50.0,
      quantity: 5,
    },
    {
      id: 4,
      title: "Zero to One",
      author: "Peter Thiel",
      price: 45.0,
      quantity: 12,
    },
    {
      id: 5,
      title: "You Don't know JS",
      author: "Kyle Sempson",
      price: 39.9,
      quantity: 9,
    },
  ]);
  const [updateMode, setUpdateMode] = useState(false);
  const [updateId, setUpdateId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [bookForm, setBookForm] = useState({
    title: "",
    author: "",
    price: "",
    quantity: "",
  });

  function handleChange(e) {
    setSuccessMessage("");
    setBookForm({
      ...bookForm,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSuccessMessage("");
    if (!bookForm.title || !bookForm.author) {
      console.log("Invalid Inputs");
      return;
    }
    // Validate quantity
    if (
      !bookForm.quantity ||
      isNaN(bookForm.quantity) ||
      Number(bookForm.quantity) <= 0
    ) {
      console.log("Invalid Inputs");
      return;
    }
    // Validate price
    if (
      !bookForm.price ||
      isNaN(bookForm.price) ||
      Number(bookForm.price) < 0
    ) {
      console.log("Invalid Inputs");
      return;
    }
    if (updateMode) {
      const selectedBook = books.find((book) => book.id === updateId);
      if (!selectedBook) {
        console.log("The Book is unavailable");
        return;
      }
      const { title, author, price, quantity } = bookForm;
      const booksAfterUpdate = books.map((book) =>
        book.id === selectedBook.id
          ? { ...book, title, author, price, quantity }
          : book,
      );
      setBooks(booksAfterUpdate);
      setUpdateId(null);
      setUpdateMode(false);
      setBookForm({
        title: "",
        author: "",
        price: "",
        quantity: "",
      });
      return;
    }
    const newBook = {
      id: books.length ? Math.max(...books.map((book) => book.id)) + 1 : 1,
      title: bookForm.title,
      author: bookForm.author,
      price: Number(bookForm.price),
      quantity: Number(bookForm.quantity),
    };
    setBooks([...books, newBook]);
    setBookForm({
      title: "",
      author: "",
      price: "",
      quantity: "",
    });
    setSuccessMessage(`${newBook.title} added successfully.`);
  }

  function handleUpdate(id) {
    setUpdateMode(true);
    const selectedBook = books.find((book) => book.id === id);
    if (!selectedBook) {
      console.log("The Book is unavailable");
      return;
    }
    setUpdateId(id);
    setBookForm({
      title: selectedBook.title,
      author: selectedBook.author,
      price: selectedBook.price,
      quantity: selectedBook.quantity,
    });
  }
  function handleDelete(id) {
    const filterdBooks = books.filter((book) => book.id !== id);
    setBooks(filterdBooks);
    setTimeout(() => {
      setSuccessMessage("Deleted Successfully");
    }, 3000);
  }

  return (
    <main className="app">
      <div className="container max-w-4xl mx-auto">
        <h1 className=" text-4xl font-medium text-center my-5">Bookstore</h1>
        <form className=" flex flex-col gap-2" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title">Title</label>
            <input
              className=" w-full form-input"
              type="text"
              id="title"
              placeholder="Title"
              name="title"
              value={bookForm.title}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="author">Author</label>
            <input
              className=" w-full form-input"
              type="text"
              id="author"
              placeholder="Author"
              name="author"
              value={bookForm.author}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="price">Price</label>
            <input
              className=" w-full form-input"
              type="text"
              id="price"
              placeholder="Price"
              name="price"
              value={bookForm.price}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="quantity">Quantity</label>
            <input
              className=" w-full form-input"
              type="text"
              id="quantity"
              placeholder="Quantity"
              name="quantity"
              value={bookForm.quantity}
              onChange={handleChange}
            />
          </div>

          <button
            className=" py-2 px-4 w-full bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            type="submit"
          >
            {updateMode ? "Update" : "Add"}
          </button>
        </form>
        {successMessage && (
          <p className="mt-2 text-green-700" role="status">
            {successMessage}
          </p>
        )}
        <section>
          <SearchBooks />
        </section>
        <section>
          <h2 className=" text-2xl font-medium my-5">Books</h2>
          <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
            {books.map((book) => (
              <div key={book.id} className=" border rounded-xl p-4">
                <h3 className=" text-xl font-bold">{book.title}</h3>
                <p className=" text-gray-600">Author: {book.author}</p>
                <p className=" text-lg font-bold">
                  ${Number(book.price).toFixed(2)}
                </p>
                <p className=" text-gray-600">Quantity: {book.quantity}</p>
                <div className=" mt-4 flex gap-2">
                  <button
                    aria-label="Add to Cart"
                    className="  text-gray-600 p-1 rounded-lg"
                  >
                    <ShoppingBag className=" inline-block" size={20} />
                  </button>
                  <button
                    aria-label="Delete"
                    className="  text-gray-600 p-1 rounded-lg"
                    onClick={() => handleDelete(book.id)}
                  >
                    <Trash className=" inline-block" size={20} />
                  </button>
                  <button
                    aria-label="Update"
                    className=" text-gray-600 p-1 rounded-lg"
                    onClick={() => handleUpdate(book.id)}
                  >
                    <Pencil className=" inline-block" size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
