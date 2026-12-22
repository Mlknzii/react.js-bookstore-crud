import { useState, useEffect } from "react";
import BookForm from "./components/BookForm";
import Books from "./components/Books";
import DeleteAlert from "./components/DeleteAlert";
import SearchBooks from "./components/SearchBooks";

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
  const [formData, setFormData] = useState(initialBookForm);
  const [searchQuery, setSearchQuery] = useState("");

  function handleChange(e) {
    setSuccessMessage("");
    setErrorMessage("");
    setFormData((prevForm) => ({
      ...prevForm,
      [e.target.name]: e.target.value,
    }));
  }
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  function handleSubmit(e) {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    if (!formData.title.trim() || !formData.author.trim()) {
      setErrorMessage("Title and Author are required.");
      return;
    }
    // Validate quantity
    // const quantity = Number(formData.quantity);
    if (
      formData.quantity.trim() === "" ||
      !Number.isInteger(Number(formData.quantity)) ||
      Number(formData.quantity) <= 0
    ) {
      setErrorMessage("Quantity must be a positive integer.");
      return;
    }
    // Validate price
    // const price = Number(formData.price);
    if (
      formData.price.trim() === "" ||
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.price) < 0
    ) {
      setErrorMessage("Price must be a valid non-negative number.");
      return;
    }
    if (editingId !== null) {
      const selectedBook = books.find((book) => book.id === editingId);
      if (!selectedBook) {
        setErrorMessage("The Book is unavailable.");
        return;
      }
      // const { title, author, price, quantity } = formData;

      setBooks((prevBooks) =>
        prevBooks.map((book) =>
          book.id === selectedBook.id
            ? {
                ...book,
                title: formData.title.trim(),
                author: formData.author.trim(),
                price: Number(formData.price),
                quantity: Number(formData.quantity),
              }
            : book,
        ),
      );
      setEditingId(null);
      setFormData(initialBookForm);
      setSuccessMessage(`${formData.title} updated successfully.`);
      return;
    }
    const newBook = {
      id: Date.now(),
      title: formData.title.trim(),
      author: formData.author.trim(),
      price: Number(formData.price),
      quantity: Number(formData.quantity),
    };
    setBooks((prevBooks) => [...prevBooks, newBook]);
    setFormData(initialBookForm);
    setSuccessMessage(`${newBook.title} added successfully.`);
    return;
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
    setFormData({
      title: selectedBook.title,
      author: selectedBook.author,
      price: String(selectedBook.price),
      quantity: String(selectedBook.quantity),
    });
  }
  function handleDelete(id) {
    setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
    setDeleteId(null);
    if (editingId === id) {
      setEditingId(null);
      setFormData(initialBookForm);
    }
    setSuccessMessage("Book deleted successfully.");
  }

  return (
    <main className="app">
      <div className="container max-w-4xl mx-auto px-5 md:px-0">
        <h1 className=" text-4xl font-medium text-center my-5">Bookstore</h1>
        <BookForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          editingId={editingId}
          initialBookForm={initialBookForm}
          setFormData={setFormData}
          setEditingId={setEditingId}
          setErrorMessage={setErrorMessage}
        />
        {successMessage && (
          <p className="mt-2 text-green-700" role="alert">
            {successMessage}
          </p>
        )}
        {errorMessage && (
          <p role="alert" className="mt-2 text-red-700">
            {errorMessage}
          </p>
        )}
        <SearchBooks
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        <Books
          books={filteredBooks}
          setDeleteId={setDeleteId}
          handleUpdate={handleUpdate}
        />
      </div>
      {deleteId && (
        <DeleteAlert
          setDeleteId={setDeleteId}
          deleteId={deleteId}
          handleDelete={handleDelete}
        />
      )}
    </main>
  );
}

export default App;
