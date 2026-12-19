import { useState, useEffect } from "react";
import { Trash, Pencil } from "lucide-react";

function App() {
  const [books, setBooks] = useState(
    JSON.parse(localStorage.getItem("books-app")) || [],
  );
  const initialBookForm = {
    title: "",
    author: "",
    price: "",
    quantity: "",
  };
  useEffect(() => {
    try {
      localStorage.setItem("books-app", JSON.stringify(books));
    } catch (error) {
      setErrorMessage("Failed to save books to localStorage.");
    }
  }, [books]);

  const [deleteId, setDeleteId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [bookForm, setBookForm] = useState(initialBookForm);

  function handleChange(e) {
    setSuccessMessage("");
    setErrorMessage("");
    setBookForm((prevForm) => ({
      ...prevForm,
      [e.target.name]: e.target.value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    if (!bookForm.title.trim() || !bookForm.author.trim()) {
      setErrorMessage("Title and Author are required.");
      return;
    }
    // Validate quantity
    const quantity = Number(bookForm.quantity);
    if (
      bookForm.quantity.trim() === "" ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      setErrorMessage("Quantity must be a positive integer.");
      return;
    }
    // Validate price
    const price = Number(bookForm.price);
    if (bookForm.price.trim() === "" || !Number.isFinite(price) || price < 0) {
      setErrorMessage("Price must be a valid non-negative number.");
      return;
    }
    if (editingId !== null) {
      const selectedBook = books.find((book) => book.id === editingId);
      if (!selectedBook) {
        setErrorMessage("The Book is unavailable.");
        return;
      }
      const { title, author, price, quantity } = bookForm;

      setBooks((prevBooks) =>
        prevBooks.map((book) =>
          book.id === selectedBook.id
            ? {
                ...book,
                title: title.trim(),
                author: author.trim(),
                price: Number(price),
                quantity: Number(quantity),
              }
            : book,
        ),
      );
      setEditingId(null);
      setBookForm(initialBookForm);
      setSuccessMessage(`${title} updated successfully.`);
      return;
    }
    const newBook = {
      id: Date.now(),
      title: bookForm.title.trim(),
      author: bookForm.author.trim(),
      price: Number(bookForm.price),
      quantity: Number(bookForm.quantity),
    };
    setBooks((prevBooks) => [...prevBooks, newBook]);
    setBookForm(initialBookForm);
    setSuccessMessage(`${newBook.title} added successfully.`);
  }

  function handleUpdate(id) {
    setSuccessMessage("");
    setErrorMessage("");
    const selectedBook = books.find((book) => book.id === id);
    if (!selectedBook) {
      setErrorMessage("The Book is unavailable.");
      return;
    }
    setEditingId(id);
    setBookForm({
      title: selectedBook.title,
      author: selectedBook.author,
      price: selectedBook.price,
      quantity: selectedBook.quantity,
    });
  }
  function handleDelete(id) {
    setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
    setDeleteId(null);
    if (editingId === id) {
      setEditingId(null);
      setBookForm(initialBookForm);
    }
    setSuccessMessage("Book deleted successfully.");
  }

  return (
    <main className="app">
      <div className="container max-w-4xl mx-auto px-5 md:px-0">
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
              type="number"
              min="0"
              step="0.01"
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
              type="number"
              min="1"
              step="1"
              id="quantity"
              placeholder="Quantity"
              name="quantity"
              value={bookForm.quantity}
              onChange={handleChange}
            />
          </div>

          <div className=" flex gap-2 mt-4">
            <button
              className=" py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              type="submit"
            >
              {editingId ? "Update" : "Add"}
            </button>
            {editingId && (
              <button
                className=" py-2 px-4 border border-gray-500 text-gray-700 rounded-lg hover:border-gray-600"
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setBookForm(initialBookForm);
                  setErrorMessage("");
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        {successMessage && (
          <p className="mt-2 text-green-700" role="status">
            {successMessage}
          </p>
        )}
        {errorMessage && (
          <p role="alert" className="mt-2 text-red-700">
            {errorMessage}
          </p>
        )}

        <section>
          <h2 className=" text-2xl font-medium my-5">Books</h2>
          <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
            {books.length ? (
              books.map((book) => (
                <div key={book.id} className=" border rounded-xl p-4">
                  <h3 className=" text-xl font-bold">{book.title}</h3>
                  <p className=" text-gray-600">Author: {book.author}</p>
                  <p className=" text-lg font-bold">
                    ${Number(book.price).toFixed(2)}
                  </p>
                  <p className=" text-gray-600">Quantity: {book.quantity}</p>
                  <div className=" mt-4 flex gap-2">
                    <button
                      aria-label="Delete"
                      className="  text-gray-600 p-1 rounded-lg"
                      onClick={() => setDeleteId(book.id)}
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
              ))
            ) : (
              <p className=" text-gray-600">No books available.</p>
            )}
          </div>
        </section>
      </div>
      {deleteId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-title"
          className=" fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
        >
          <div className=" bg-white p-6 rounded-lg shadow-lg">
            <h3 className=" text-lg font-bold mb-4">Confirm Delete</h3>
            <p className=" text-gray-600 mb-4">
              Are you sure you want to delete this book?
            </p>
            <div className=" flex gap-2">
              <button
                type="button"
                className=" py-2 px-4 bg-red-500 text-white rounded-lg hover:bg-red-600"
                onClick={() => {
                  handleDelete(deleteId);
                }}
              >
                Delete
              </button>
              <button
                type="button"
                className=" py-2 px-4 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
