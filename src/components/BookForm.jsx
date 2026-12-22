import React from "react";

function BookForm({
  formData,
  handleChange,
  handleSubmit,
  editingId,
  initialBookForm,
  setEditingId,
  setFormData,
  setErrorMessage,
}) {
  return (
    <form className=" flex flex-col gap-2" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">Title</label>
        <input
          className=" w-full form-input"
          type="text"
          id="title"
          placeholder="Title"
          name="title"
          value={formData.title}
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
          value={formData.author}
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
          value={formData.price}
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
          value={formData.quantity}
          onChange={handleChange}
        />
      </div>

      <div className=" flex gap-2 mt-4">
        <button
          className=" py-2 px-4 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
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
              setFormData(initialBookForm);
              setErrorMessage("");
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default BookForm;
