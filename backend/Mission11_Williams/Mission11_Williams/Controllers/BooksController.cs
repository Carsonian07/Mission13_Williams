using Microsoft.AspNetCore.Mvc;
using Mission11.API.Data;
using Mission11.API.Models;

namespace Mission11.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class BooksController : ControllerBase
    {
        private BookstoreContext _context;

        public BooksController(BookstoreContext temp)
        {
            _context = temp;
        }

        [HttpGet(Name = "GetBooks")]
        public IActionResult Get(
            int pageSize = 5,
            int pageNum = 1,
            bool sortAscending = true,
            string? category = null
        )
        {
            var query = _context.Books.AsQueryable();

            if (!string.IsNullOrEmpty(category))
            {
                query = query.Where(b => b.Category == category);
            }

            query = sortAscending
                ? query.OrderBy(b => b.Title)
                : query.OrderByDescending(b => b.Title);

            var something = new BooksResponse
            {
                Books = query
                    .Skip((pageNum - 1) * pageSize)
                    .Take(pageSize)
                    .ToList(),

                TotalNumBooks = query.Count()
            };

            return Ok(something);
        }

        [HttpGet("categories")]
        public IActionResult GetCategories()
        {
            var categories = _context.Books
                .Select(b => b.Category)
                .Distinct()
                .OrderBy(c => c)
                .ToList();

            return Ok(categories);
        }
    }
}