import { useEffect, useState } from "react";
import type { Book } from "../../types/Book";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5242";

function AdminBooks() {
  const [books, setBooks] = useState<Book[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await fetch(`${API_BASE}/Books?pageSize=1000&pageNum=1`);
      const data = await response.json();
      setBooks(data.books);
    };

    fetchBooks();
  }, []);

const handleDelete = async (id: number) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this book?"
  );

  if (!confirmDelete) return;

  const response = await fetch(`${API_BASE}/Books/${id}`, {
    method: "DELETE",
  });

  if (response.ok) {
    setBooks(books.filter((b) => b.bookID !== id));
  } else {
    const errorText = await response.text();
    console.log("Delete failed status:", response.status);
    console.log("Delete failed response:", errorText);
    alert(`Delete failed. Status: ${response.status}`);
  }
};

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Admin Book Management</h1>

      <button
        className="btn btn-success mb-3"
        onClick={() => navigate("/addbook")}
        >
        Add New Book
        </button>

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Publisher</th>
            <th>Category</th>
            <th>Price</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {books.map((b) => (
            <tr key={b.bookID}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.publisher}</td>
              <td>{b.category}</td>
              <td>${b.price.toFixed(2)}</td>
              <td>
                <button
                className="btn btn-primary btn-sm me-2"
                onClick={() => navigate(`/editbook/${b.bookID}`)}
                >
                Edit
                </button>

                <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(b.bookID)}
                >
                Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminBooks;
