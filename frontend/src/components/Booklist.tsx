import { useEffect, useState } from "react";
import type { Book } from "../../types/Book";
import type { BooksResponse } from "../../types/BooksResponse";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5242";

function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [pageSize, setPageSize] = useState<number>(5);
  const savedLocation = sessionStorage.getItem("shoppingLocation");
  const initialLocation = savedLocation ? JSON.parse(savedLocation) : null;
  const [pageNum, setPageNum] = useState<number>(initialLocation?.pageNum || 1);
  const [totalNumBooks, setTotalNumBooks] = useState<number>(0);
  const [sortAscending, setSortAscending] = useState<boolean>(true);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialLocation?.selectedCategory || "All"
  );
  const { addToCart, cartCount, cartTotal } = useCart();

  useEffect(() => {
  const fetchCategories = async () => {
    const response = await fetch(`${API_BASE}/Books/categories`);
    const data: string[] = await response.json();
    setCategories(data);
  };

  fetchCategories();
}, []);

const handleCategoryChange = (category: string) => {
  setSelectedCategory(category);
  setPageNum(1);
};

useEffect(() => {
  const fetchBooks = async () => {
    let url = `${API_BASE}/Books?pageSize=${pageSize}&pageNum=${pageNum}&sortAscending=${sortAscending}`;

    if (selectedCategory !== "All") {
      url += `&category=${encodeURIComponent(selectedCategory)}`;
    }

    const response = await fetch(url);

    const data: BooksResponse = await response.json();
    setBooks(data.books);
    setTotalNumBooks(data.totalNumBooks);
  };

  fetchBooks();
}, [pageSize, pageNum, sortAscending, selectedCategory]);

    useEffect(() => {
    sessionStorage.setItem(
      "shoppingLocation",
      JSON.stringify({
        pageNum,
        selectedCategory,
      })
    );
  }, [pageNum, selectedCategory]);

  const totalPages = Math.ceil(totalNumBooks / pageSize);

  return (
    <div className="container mt-4">
      <h1 className="mb-4 text-center">Online Bookstore</h1>

      <div className="row">

        {/* LEFT COLUMN */}
        <div className="col-md-3">

          {/* Cart Summary */}
          <div className="card p-3 mb-4">
            <h5>Cart Summary</h5>

            <p>
              <strong>Items:</strong> {cartCount}
            </p>

            <p>
              <strong>Total:</strong> ${cartTotal.toFixed(2)}
            </p>

            <Link to="/cart" className="btn btn-outline-dark">
              View Cart
              <span className="badge bg-dark ms-2">
                {cartCount}
              </span>
            </Link>
          </div>

          {/* Categories */}
          <div className="accordion mb-4" id="categoryAccordion">
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseCategories"
                >
                  Browse Categories
                </button>
              </h2>

              <div
                id="collapseCategories"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body">
                  <button
                    className={`btn me-2 mb-2 ${
                      selectedCategory === "All"
                        ? "btn-primary"
                        : "btn-outline-primary"
                    }`}
                    onClick={() => handleCategoryChange("All")}
                  >
                    All
                  </button>

                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`btn me-2 mb-2 ${
                        selectedCategory === cat
                          ? "btn-primary"
                          : "btn-outline-primary"
                      }`}
                      onClick={() => handleCategoryChange(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div className="col-md-9">

          {/* Controls */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <label className="me-2 fw-bold">
                Results per page:
              </label>

              <select
                className="form-select d-inline w-auto"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPageNum(1);
                }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={15}>15</option>
              </select>
            </div>

            <div>
              <label className="me-2 fw-bold">
                Sort by Title:
              </label>

              <button
                className="btn btn-primary"
                onClick={() =>
                  setSortAscending(!sortAscending)
                }
              >
                {sortAscending ? "A → Z" : "Z → A"}
              </button>
            </div>
          </div>

          {/* Books */}
          {books.map((b) => (
            <div
              className="card mb-3 shadow-sm"
              key={b.bookID}
            >
              <div className="card-body">
                <h4 className="card-title">{b.title}</h4>
                <p className="card-text mb-1"><strong>Author:</strong> {b.author}</p>
                <p className="card-text mb-1"><strong>Publisher:</strong> {b.publisher}</p>
                <p className="card-text mb-1"><strong>ISBN:</strong> {b.isbn}</p>
                <p className="card-text mb-1"><strong>Classification:</strong>{" "}{b.classification}</p>
                <p className="card-text mb-1"><strong>Category:</strong> {b.category}</p>
                <p className="card-text mb-1"><strong>Pages:</strong> {b.pageCount}</p>
                <p className="card-text mb-0"><strong>Price:</strong> $ {b.price.toFixed(2)}</p>
                <button
                  className="btn btn-success mt-2"
                  onClick={() => addToCart(b)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}

          {/* Pagination */}
          <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
            <button
              className="btn btn-outline-secondary"
              disabled={pageNum === 1}
              onClick={() =>
                setPageNum(pageNum - 1)
              }
            >
              Previous
            </button>
            <span className="fw-bold">Page {pageNum} of {totalPages}</span>
            <button
              className="btn btn-outline-secondary"
              disabled={pageNum === totalPages}
              onClick={() =>
                setPageNum(pageNum + 1)
              }
            >
              Next
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default BookList;
