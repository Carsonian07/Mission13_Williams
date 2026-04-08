using Microsoft.EntityFrameworkCore;
using Mission11.API.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var configuredConnectionString = builder.Configuration.GetConnectionString("BookstoreConnection");
var sqlitePath = Path.Combine(builder.Environment.ContentRootPath, "Bookstore.sqlite");
var sqliteConnectionString = string.IsNullOrWhiteSpace(configuredConnectionString)
    ? $"Data Source={sqlitePath}"
    : configuredConnectionString.Replace("Data Source=Bookstore.sqlite", $"Data Source={sqlitePath}");

builder.Services.AddDbContext<BookstoreContext>(options =>
    options.UseSqlite(sqliteConnectionString));

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowReactApp");

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<BookstoreContext>();
    db.Database.EnsureCreated();
}

app.Run();
