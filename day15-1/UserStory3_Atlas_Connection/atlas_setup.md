# User Story 3: MongoDB Atlas Connection

Here is what I did to get the database onto the cloud.

**1. Create a free cluster:**
I logged into MongoDB Atlas, created a new project, and spun up an M0 free tier cluster.

**2. Create the database:**
In the Atlas UI (under Collections), I created a new database named `BookVerseDB` and added empty `Authors`, `Books`, and `Users` collections.

**3. Import local data:**
I used MongoDB Compass for this part. 
- Connected to my local DB.
- Exported the `Authors`, `Books`, and `Users` collections as JSON files.
- Then I connected to the new Atlas cluster string in Compass.
- Clicked "Add Data" -> "Import File" to upload those JSON files into the cloud collections.

**4. Connection string:**
To connect from my Node app, I grabbed the connection string from Atlas. It looks something like this:
```javascript
const mongoose = require('mongoose');

const url = "mongodb+srv://lalithmr:lalith@cluster0.cxeqd1q.mongodb.net/" ;

mongoose.connect(url)
  .then(() => console.log("Connected to Atlas!"))
  .catch(err => console.log(err));
```
