import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5242";

function EditBook() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [book, setBook] = useState<any>({
    bookID: 0,
    title: "",
    author: "",
    publisher: "",
    isbn: "",
    classification: "",
    category: "",
    pageCount: 0,
    price: 0,
  });

  useEffect(() => {
    const fetchBook = async () => {
      const response = await fetch(`${API_BASE}/Books/${id}`);
      const data = await response.json();
      setBook(data);
    };

    fetchBook();
  }, [id]);

  const handleChange = (e: any) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
  e.preventDefault();

  const response = await fetch(`${API_BASE}/Books/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...book,
      bookID: Number(id),
      pageCount: Number(book.pageCount),
      price: Number(book.price),
    }),
  });

  if (response.ok) {
    navigate("/adminbooks");
  } else {
    const errorText = await response.text();
    console.log("PUT failed status:", response.status);
    console.log("PUT failed response:", errorText);
    alert(`Update failed. Status: ${response.status}`);
  }
};

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Edit Book</h2>

      <form onSubmit={handleSubmit}>
        <label className="form-label fw-bold">Title</label>
        <input
          className="form-control mb-3"
          name="title"
          value={book.title}
          onChange={handleChange}
        />

        <label className="form-label fw-bold">Author</label>
        <input
          className="form-control mb-3"
          name="author"
          value={book.author}
          onChange={handleChange}
        />

        <label className="form-label fw-bold">Publisher</label>
        <input
          className="form-control mb-3"
          name="publisher"
          value={book.publisher}
          onChange={handleChange}
        />

        <label className="form-label fw-bold">ISBN</label>
        <input
          className="form-control mb-3"
          name="isbn"
          value={book.isbn}
          onChange={handleChange}
        />

        <label className="form-label fw-bold">Classification</label>
        <input
          className="form-control mb-3"
          name="classification"
          value={book.classification}
          onChange={handleChange}
        />

        <label className="form-label fw-bold">Category</label>
        <input
          className="form-control mb-3"
          name="category"
          value={book.category}
          onChange={handleChange}
        />

        <label className="form-label fw-bold">Page Count</label>
        <input
          type="number"
          className="form-control mb-3"
          name="pageCount"
          value={book.pageCount}
          onChange={handleChange}
        />

        <label className="form-label fw-bold">Price</label>
        <input
          type="number"
          step="0.01"
          className="form-control mb-4"
          name="price"
          value={book.price}
          onChange={handleChange}
        />

        <button className="btn btn-primary">
          Save Changes
        </button>

        <button
          type="button"
          className="btn btn-secondary ms-2"
          onClick={() => navigate("/adminbooks")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditBook;
