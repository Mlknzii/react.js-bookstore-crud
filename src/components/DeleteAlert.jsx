import React from "react";

function DeleteAlert({ deleteId, setDeleteId, handleDelete }) {
  return (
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
  );
}

export default DeleteAlert;
