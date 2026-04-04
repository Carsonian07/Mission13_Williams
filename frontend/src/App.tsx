import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BookList from "./components/Booklist";
import CartPage from "./components/CartPage";
import AdminBooks from "./components/AdminBooks";
import AddBook from "./components/AddBook";
import EditBook from "./components/EditBook";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path='/adminbooks' element={<AdminBooks />} />
        <Route path="/addbook" element={<AddBook />} />
        <Route path="/editbook/:id" element={<EditBook />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;