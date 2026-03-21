import { useEffect, useState } from "react";
import type { Book } from "../../types/Book";
import type { BooksResponse } from "../../types/BooksResponse";

function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [pageSize, setPageSize] = useState<number>(5);
  const [pageNum, setPageNum] = useState<number>(1);
  const [totalNumBooks, setTotalNumBooks] = useState<number>(0);
  const [sortAscending, setSortAscending] = useState<boolean>(true);

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch(
        `http://localhost:5242/Books?pageSize=${pageSize}&pageNum=${pageNum}&sortAscending=${sortAscending}`
      );

      const data: BooksResponse = await response.json();
      setBooks(data.books);
      setTotalNumBooks(data.totalNumBooks);
    };

    fetchBooks();
  }, [pageSize, pageNum, sortAscending]);

  const totalPages = Math.ceil(totalNumBooks / pageSize);

  return (
    <div className="container mt-4">
      <h1 className="mb-4 text-center">Online Bookstore</h1>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <label className="me-2 fw-bold">Results per page:</label>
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
          <label className="me-2 fw-bold">Sort by Title:</label>
          <button
            className="btn btn-primary"
            onClick={() => setSortAscending(!sortAscending)}
          >
            {sortAscending ? "A → Z" : "Z → A"}
          </button>
        </div>
      </div>

      {books.map((b) => (
        <div className="card mb-3 shadow-sm" key={b.bookID}>
          <div className="card-body">
            <h4 className="card-title">{b.title}</h4>
            <p className="card-text mb-1"><strong>Author:</strong> {b.author}</p>
            <p className="card-text mb-1"><strong>Publisher:</strong> {b.publisher}</p>
            <p className="card-text mb-1"><strong>ISBN:</strong> {b.isbn}</p>
            <p className="card-text mb-1"><strong>Classification:</strong> {b.classification}</p>
            <p className="card-text mb-1"><strong>Category:</strong> {b.category}</p>
            <p className="card-text mb-1"><strong>Pages:</strong> {b.pageCount}</p>
            <p className="card-text mb-0"><strong>Price:</strong> ${b.price.toFixed(2)}</p>
          </div>
        </div>
      ))}

      <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
        <button
          className="btn btn-outline-secondary"
          disabled={pageNum === 1}
          onClick={() => setPageNum(pageNum - 1)}
        >
          Previous
        </button>

        <span className="fw-bold">
          Page {pageNum} of {totalPages}
        </span>

        <button
          className="btn btn-outline-secondary"
          disabled={pageNum === totalPages}
          onClick={() => setPageNum(pageNum + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default BookList;