import { Trash, Pencil } from "lucide-react";
function Books({ books, setDeleteId, handleUpdate }) {
  return (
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
  );
}

export default Books;
