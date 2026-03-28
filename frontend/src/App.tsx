import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BookList from "./components/Booklist";
import CartPage from "./components/CartPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;