import { create } from "zustand";

export const useBookStore = create((set) => ({
  books: [],
  createBook: ({ title, author, price, quantity }) =>
    set((state) => {
      const newBooks = [
        ...state.books,
        {
          id: Date.now(),
          title: title.trim(),
          author: author.trim(),
          price: Number(price),
          quantity: Number(quantity),
        },
      ];
      return { books: newBooks };
    }),
  updateBook: (id, updatedData) =>
    set((state) => {
      const newBooks = state.books.map((book) => {
        book.id === id ? { ...book, ...updatedData } : book;
      });
      return { books: newBooks };
    }),
  removeBook: (id) =>
    set((state) => {
      const newBooks = state.books.filter((book) => {
        book.id !== id;
      });
      return { books: newBooks };
    }),
}));
