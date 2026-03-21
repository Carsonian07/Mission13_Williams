namespace Mission11.API.Models
{
    public class BooksResponse
    {
        public List<Book> Books { get; set; } = new();
        public int TotalNumBooks { get; set; }
    }
}