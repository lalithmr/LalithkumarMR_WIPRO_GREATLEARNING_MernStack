# User Story 1: Indexing and Optimization

**1. Identifying fields to index:**
Since we search for books by genre and author a lot, and also filter by rating scores, I decided to index `genre`, `authorId`, and `ratings.score`.

**2. Creating the indexes:**
```javascript
db.Books.createIndex({ genre: 1 })
db.Books.createIndex({ authorId: 1 })
db.Books.createIndex({ "ratings.score": -1 }) // sorting highest ratings first
```

**3. Checking query performance:**
Before creating the index on genre, I ran:
```javascript
db.Books.find({ genre: "Science Fiction" }).explain("executionStats")
```
It did a full collection scan (COLLSCAN).
After adding the index, I ran it again and it used an index scan (IXSCAN). The execution time was much faster.

**4. Dropping an unnecessary index:**
I realized I don't really need a dedicated index just for `ratings.score` right now since my dataset is small and aggregations usually scan anyway.
```javascript
db.Books.dropIndex("ratings.score_-1")
```
When I dropped it, write operations got slightly faster because MongoDB didn't have to update that index every time a rating was added.
