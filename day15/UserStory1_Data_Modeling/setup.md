# User Story 1: Database Setup and Data Modeling

I created a new database named `BookVerseDB`. I decided to use references for authors (since an author can have many books and we might want to query author details separately without duplicating them) and embedded documents for the ratings directly inside the books, since ratings are mostly loaded when viewing a book.

To create the DB and use it:
```javascript
use BookVerseDB
```

Then I inserted the sample data into the collections `Authors`, `Books`, and `Users`. I exported the data into JSON files in this folder (`Authors.json`, `Books.json`, `Users.json`).

Example of inserting the users:
```javascript
db.Users.insertMany([
  {
    name: "Lalith",
    email: "lalith@gmail.com",
    joinDate: ISODate("2025-01-15T00:00:00Z")
  },
  {
    name: "Jeeva",
    email: "jeeva@gmail.com",
    joinDate: ISODate("2026-02-10T00:00:00Z")
  },
  {
    name: "Ashwin",
    email: "ashwin@gmail.com",
    joinDate: ISODate("2026-04-01T00:00:00Z")
  }
])
```
