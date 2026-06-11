# User Story 2: Aggregation Framework

Here are the aggregation pipelines I put together for the reports.

**1. Calculate average rating per book:**
```javascript
db.Books.aggregate([
  { $unwind: "$ratings" },
  { $group: { _id: "$title", avgRating: { $avg: "$ratings.score" } } }
])
```

**2. Top 3 highest-rated books:**
```javascript
db.Books.aggregate([
  { $unwind: "$ratings" },
  { $group: { _id: "$title", avgRating: { $avg: "$ratings.score" } } },
  { $sort: { avgRating: -1 } },
  { $limit: 3 }
])
```

**3. Count of books per genre:**
```javascript
db.Books.aggregate([
  { $group: { _id: "$genre", totalBooks: { $sum: 1 } } }
])
```

**4. Authors with more than 2 books:**
```javascript
db.Books.aggregate([
  { $group: { _id: "$authorId", bookCount: { $sum: 1 } } },
  { $match: { bookCount: { $gt: 2 } } }
])
```

**5. Total reward points (sum of ratings) per author:**
I had to unwind the ratings and then group by `authorId` to sum up the scores.
```javascript
db.Books.aggregate([
  { $unwind: "$ratings" },
  { $group: { _id: "$authorId", totalPoints: { $sum: "$ratings.score" } } }
])
```
