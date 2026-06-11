# User Story 2: CRUD Operations
Here are the queries I ran for the CRUD tasks.
**1. Insert new users and books into the database.**
I added one new user and one new book just to test the insert.
```javascript
db.Users.insertOne({
  name: "Sanjay",
  email: "sanjay@gmail.com",
  joinDate: ISODate("2026-05-15T00:00:00Z")
})

db.Books.insertOne({
  title: "The Martian",
  genre: "Science Fiction",
  publicationYear: 2011,
  authorId: ObjectId("3"), // pretending Andy Weir wrote The Martian for this test
  ratings: []
})
```

**2. Retrieve all books of the genre “Science Fiction”.**
```javascript
db.Books.find({ genre: "Science Fiction" })
```

**3. Update the publicationYear of one book.**
I updated the year for "The Martian" to 2011.
```javascript
db.Books.updateOne(
  { title: "The Martian" },
  { $set: { publicationYear: 2011 } }
)
```

**4. Delete one user record from the collection.**
I deleted the user John Doe because he cancelled his account.
```javascript
db.Users.deleteOne({ email: "sanjay@test.com" })
```

**5. Add a new rating to a book document using the $push operator.**
I added a new rating from Alice to the book Project Hail Mary.
```javascript
db.Books.updateOne(
  { title: "Project Hail Mary" },
  { $push: { ratings: { user: "alice", score: 5, comment: "Incredible!" } } }
)
```
