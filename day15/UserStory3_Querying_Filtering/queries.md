# User Story 3: Querying and Filtering Data

**1. Retrieve all books published after 2015.**
I used the `$gt` operator on the year.
```javascript
db.Books.find({ publicationYear: { $gt: 2015 } })
```

**2. Find authors who have written books in the “Fantasy” genre.**
Since the genre is stored in the Books collection but author details are in Authors, I did this in two steps to keep it simple, though you could also use `$lookup`.
```javascript
// First get the author IDs of fantasy books
const fantasyBooks = db.Books.find({ genre: "Fantasy" }).toArray();
const authorIds = fantasyBooks.map(book => book.authorId);

// Then search the Authors collection using those IDs
db.Authors.find({ _id: { $in: authorIds } })
```

**3. Retrieve all users who joined within the last 6 months.**
Assuming today is around June 2026, 6 months ago would be December 2025. I used the `$gte` operator for the date.
```javascript
db.Users.find({ joinDate: { $gte: ISODate("2025-12-01T00:00:00Z") } })
```

**4. Find books with an average rating greater than 4.**
I used the aggregation pipeline for this because the ratings are inside an array and I needed to calculate the average first.
```javascript
db.Books.aggregate([
  { $unwind: "$ratings" },
  { $group: { 
      _id: "$_id", 
      title: { $first: "$title" }, 
      avgRating: { $avg: "$ratings.score" } 
    } 
  },
  { $match: { avgRating: { $gt: 4 } } }
])
```