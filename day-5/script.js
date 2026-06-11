async function loadPosts() {
  document.getElementById("posts-error").textContent = "";
  document.getElementById("posts-list").innerHTML = "";
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) throw new Error("Failed to load posts");
    const posts = await response.json();
    for (let i = 0; i < 5; i++) {
      const li = document.createElement("li");
      li.textContent = posts[i].title;
      document.getElementById("posts-list").appendChild(li);
    }
  } catch (error) {
    document.getElementById("posts-error").textContent = error.message;
  }
}
async function loadTodos() {
  document.getElementById("todos-error").textContent = "";
  document.getElementById("todos-list").innerHTML = "";
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    if (!response.ok) throw new Error("Failed to load todos");
    const todos = await response.json();
    for (let i = 0; i < 5; i++) {
      const li = document.createElement("li");
      const status = todos[i].completed ? "[Done]" : "[Pending]";
      li.textContent = status + " " + todos[i].title;
      document.getElementById("todos-list").appendChild(li);
    }
  } catch (error) {
    document.getElementById("todos-error").textContent = error.message;
  }
}
document.getElementById("load-posts").addEventListener("click", () => {
  document.getElementById("posts-section").style.display = "block";
  document.getElementById("todos-section").style.display = "none";
  loadPosts();
});

document.getElementById("load-todos").addEventListener("click", () => {
  document.getElementById("posts-section").style.display = "none";
  document.getElementById("todos-section").style.display = "block";
  loadTodos();
});

document.getElementById("load-all").addEventListener("click", () => {
  document.getElementById("posts-section").style.display = "block";
  document.getElementById("todos-section").style.display = "block";
  loadPosts();
  loadTodos();
});