import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    publisher: "",
    isbn: "",
    classification: "",
    category: "",
    pageCount: 0,
    price: 0,
  });

  const handleChange = (e: any) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
  e.preventDefault();

  const response = await fetch("http://localhost:5242/Books", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...book,
      pageCount: Number(book.pageCount),
      price: Number(book.price),
    }),
  });

  if (response.ok) {
    navigate("/adminbooks");
  } else {
    const errorText = await response.text();
    console.log("POST failed status:", response.status);
    console.log("POST failed response:", errorText);
    alert(`Add book failed. Status: ${response.status}`);
  }
};

  return (
    <div className="container mt-4">
      <h2>Add New Book</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-2"
          name="title"
          placeholder="Title"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="author"
          placeholder="Author"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="publisher"
          placeholder="Publisher"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="isbn"
          placeholder="ISBN"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="classification"
          placeholder="Classification"
          onChange={handleChange}
        />

        <input
          className="form-control mb-2"
          name="category"
          placeholder="Category"
          onChange={handleChange}
        />

        <input
          type="number"
          className="form-control mb-2"
          name="pageCount"
          placeholder="Page Count"
          onChange={handleChange}
        />

        <input
          type="number"
          step="0.01"
          className="form-control mb-3"
          name="price"
          placeholder="Price"
          onChange={handleChange}
        />

        <button className="btn btn-primary">
          Save Book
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

export default AddBook;