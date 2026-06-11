const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const User = require("./models/User");
const { body, validationResult } = require("express-validator");
const rateLimit = require("express-rate-limit");
const multer = require("multer");
const http = require("http");
const { Server } = require("socket.io");
const fs = require("fs");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = 4201;

// ================= VIEW ENGINE =================
app.set("view engine", "ejs");
app.set("views", "./views");

// ================= MIDDLEWARE =================
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(
  session({
    secret: "skillsphere_secret",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

// ================= MONGODB =================
mongoose
  .connect(
    "mongodb+srv://lalithmr:lalithmr@cluster0.cxeqd1q.mongodb.net/skillsphere-lms"
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ================= PASSPORT =================
passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
    },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ email });

        if (!user) {
          return done(null, false, {
            message: "Invalid Email",
          });
        }

        if (user.password !== password) {
          return done(null, false, {
            message: "Invalid Password",
          });
        }

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

// ================= HOME =================
app.get("/", (req, res) => {
  res.send(`
        <h1>Welcome to SkillSphere LMS</h1>
        <a href="/register">Register</a><br>
        <a href="/login">Login</a><br>
        <a href="/chat">Chat</a><br>
    `);
});

// ================= REGISTER =================
app.get("/register", (req, res) => {
  res.render("register");
});

app.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const user = new User({
      name,
      email,
      password,
      role,
    });

    await user.save();

    res.send("Registration Successful");
  } catch (err) {
    res.status(500).send("Registration Failed");
  }
});

// ================= LOGIN =================
app.get("/login", (req, res) => {
  res.render("login");
});

app.post(
  "/login",
  passport.authenticate("local", {
    failureRedirect: "/login",
  }),
  (req, res) => {
    if (req.user.role === "admin") {
      return res.redirect("/admin");
    }

    res.send(`
            Login Successful <br>
            <a href="/chat">Go To Chat</a>
        `);
  }
);

// ================= LOGOUT =================
app.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);

    res.redirect("/login");
  });
});

// ================= RBAC =================
const isAdmin = (req, res, next) => {
  if (!req.isAuthenticated()) {
    return res.status(401).send("Access Denied");
  }

  if (req.user.role !== "admin") {
    return res.status(403).send("Only Admin Allowed");
  }

  next();
};

app.get("/admin", isAdmin, (req, res) => {
  res.send("<h1>Welcome Admin</h1>");
});

// ================= RATE LIMITER =================
const apiLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 5,
  message: {
    error: "Too many requests",
  },
});

app.use("/api", apiLimiter);

// ================= COURSES CRUD =================
let courses = [
  {
    id: 1,
    name: "JavaScript Basics",
    duration: "3 Weeks",
  },
];

app.get("/api/courses", (req, res) => {
  res.json(courses);
});

app.post(
  "/api/courses",
  [
    body("name").notEmpty().withMessage("Course name required"),
    body("duration").notEmpty().withMessage("Duration required"),
  ],
  (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: errors.array()[0].msg,
      });
    }

    const newCourse = {
      id: courses.length + 1,
      name: req.body.name,
      duration: req.body.duration,
    };

    courses.push(newCourse);

    res.status(201).json(newCourse);
  }
);

app.put("/api/courses/:id", (req, res) => {
  const course = courses.find(
    (c) => c.id === parseInt(req.params.id)
  );

  if (!course) {
    return res.status(404).json({
      error: "Course not found",
    });
  }

  if (req.body.name) {
    course.name = req.body.name;
  }

  if (req.body.duration) {
    course.duration = req.body.duration;
  }

  res.json(course);
});

app.delete("/api/courses/:id", (req, res) => {
  const index = courses.findIndex(
    (c) => c.id === parseInt(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      error: "Course not found",
    });
  }

  const deleted = courses.splice(index, 1);

  res.json(deleted[0]);
});

// ================= FILE UPLOAD =================
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });

app.use("/materials", express.static("uploads"));

app.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).send("No file uploaded");
  }

  res.send(`File uploaded successfully: ${req.file.originalname}`);
});

// ================= CHAT =================
app.get("/chat", (req, res) => {
  const uploadDir = "uploads";
  let filesList = [];
  if (fs.existsSync(uploadDir)) {
    filesList = fs.readdirSync(uploadDir).filter(file => file.toLowerCase().endsWith(".pdf"));
  }
  res.render("chat", {
    user: req.user || null,
    files: filesList
  });
});

io.on("connection", (socket) => {
  console.log("User Connected");

  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected");
  });
});

// ================= SERVER =================
server.listen(PORT, () => {
  console.log(`Server Running: http://localhost:${PORT}`);
});