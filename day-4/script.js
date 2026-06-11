const users = [{ name: "Student One", username: "student1", password: "pass123" }];

const activities = [
  { id: 1, activity: "create project file which contains tables between 12 to 19", subject: "Maths" },
  { id: 2, activity: "write an essay on global warming", subject: "Science" },
  { id: 3, activity: "read chapter 4 and answer questions", subject: "English" },
  { id: 4, activity: "draw a map of your country", subject: "Geography" },
  { id: 5, activity: "solve algebra equations worksheet", subject: "Maths" }
];

const homeSection = document.getElementById("home-section");
const welcomeSection = document.getElementById("welcome-section");
const activitySection = document.getElementById("activity-section");
const welcomeTitle = document.getElementById("welcome-title");
const subjectFilter = document.getElementById("subject-filter");
const activityList = document.getElementById("activity-list");
const loginMessage = document.getElementById("login-message");
const registerMessage = document.getElementById("register-message");

function showSection(section) {
  homeSection.classList.add("hidden");
  welcomeSection.classList.add("hidden");
  activitySection.classList.add("hidden");
  section.classList.remove("hidden");
}

function loadSubjects() {
  const subjects = [];
  for (let i = 0; i < activities.length; i++) {
    if (!subjects.includes(activities[i].subject)) {
      subjects.push(activities[i].subject);
      
      const option = document.createElement("option");
      option.value = activities[i].subject;
      option.textContent = activities[i].subject;
      subjectFilter.appendChild(option);
    }
  }
}

function renderActivities(subject) {
  activityList.innerHTML = "";
  
  let count = 0;
  for (let i = 0; i < activities.length; i++) {
    if (subject === "All" || activities[i].subject === subject) {
      count++;
      const div = document.createElement("div");
      div.className = "activity-item";
      div.innerHTML = "<h3>" + activities[i].subject + "</h3><p>" + activities[i].activity + "</p>";
      activityList.appendChild(div);
    }
  }
  
  if (count === 0) {
    activityList.innerHTML = "<p>No activities found.</p>";
  }
}

document.getElementById("register-form").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("register-name").value;
  const username = document.getElementById("register-username").value;
  const password = document.getElementById("register-password").value;

  if (!name || !username || !password) {
    registerMessage.textContent = "Please fill all fields";
    return;
  }

  for (let i = 0; i < users.length; i++) {
    if (users[i].username === username) {
      registerMessage.textContent = "Username already exists";
      return;
    }
  }

  users.push({ name: name, username: username, password: password });
  registerMessage.textContent = "Registration successful";
  document.getElementById("register-form").reset();
});

document.getElementById("login-form").addEventListener("submit", function(event) {
  event.preventDefault();
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;

  let foundUser = null;
  for (let i = 0; i < users.length; i++) {
    if (users[i].username === username && users[i].password === password) {
      foundUser = users[i];
      break;
    }
  }

  if (!foundUser) {
    loginMessage.textContent = "Invalid username or password";
    return;
  }

  loginMessage.textContent = "";
  welcomeTitle.textContent = "Welcome, " + foundUser.name;
  document.getElementById("login-form").reset();
  showSection(welcomeSection);
});

document.getElementById("monthly-chart-btn").addEventListener("click", function() {
  renderActivities(subjectFilter.value);
  showSection(activitySection);
});

document.getElementById("logout-btn").addEventListener("click", function() {
  showSection(homeSection);
});

document.getElementById("back-btn").addEventListener("click", function() {
  showSection(welcomeSection);
});

subjectFilter.addEventListener("change", function() {
  renderActivities(subjectFilter.value);
});

loadSubjects();
renderActivities("All");