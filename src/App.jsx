import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import BooksPage from "./pages/BooksPage";
import Sidebar from "./components/layout/Sidebar";
function App() {
  return (
    <main className="app">
      <Sidebar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<BooksPage />} />
      </Routes>
    </main>
  );
}

export default App;
