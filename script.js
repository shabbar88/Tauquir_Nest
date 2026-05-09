const PASSWORD = "mypassword";

/* DATE & TIME */

function getCurrentDateTime() {
  const now = new Date();
  return now.toLocaleString();
}

/* PASSWORD CHECK */

function checkPassword() {
  const enteredPassword = prompt("Enter password");

  if (enteredPassword !== PASSWORD) {
    alert("Wrong password");

    return false;
  }

  return true;
}

/* DELETE */

function deleteItem(button) {
  if (!checkPassword()) return;

  button.parentElement.remove();
}

/* ADD THOUGHT */

function addPost() {
  if (!checkPassword()) return;

  const title = document.getElementById("postTitle").value;
  const content = document.getElementById("postContent").value;

  if (title === "" || content === "") {
    alert("Please fill all fields");

    return;
  }

  const dateTime = getCurrentDateTime();

  const post = document.createElement("div");

  post.className = "post";

  post.innerHTML = `
    <h3>${title}</h3>

    <p>${content}</p>

    <small>Posted on: ${dateTime}</small>

    <br><br>

    <button onclick="deleteItem(this)">
      Delete
    </button>
  `;

  document.getElementById("posts").prepend(post);

  document.getElementById("postTitle").value = "";
  document.getElementById("postContent").value = "";
}

/* ADD VOCABULARY */

function addVocabulary() {
  if (!checkPassword()) return;

  const word = document.getElementById("word").value;
  const meaning = document.getElementById("meaning").value;

  if (word === "" || meaning === "") {
    alert("Please fill all fields");

    return;
  }

  const dateTime = getCurrentDateTime();

  const vocab = document.createElement("div");

  vocab.className = "vocab-item";

  vocab.innerHTML = `
    <h3>${word}</h3>

    <p>${meaning}</p>

    <small>Added on: ${dateTime}</small>

    <br><br>

    <button onclick="deleteItem(this)">
      Delete
    </button>
  `;

  document.getElementById("vocabulary").prepend(vocab);

  document.getElementById("word").value = "";
  document.getElementById("meaning").value = "";
}

/* ADD BLOG */

function addBlog() {
  if (!checkPassword()) return;

  const title = document.getElementById("blogTitle").value;
  const content = document.getElementById("blogContent").value;

  if (title === "" || content === "") {
    alert("Please fill all fields");

    return;
  }

  const dateTime = getCurrentDateTime();

  const blog = document.createElement("div");

  blog.className = "blog-post";

  blog.innerHTML = `
    <h3>${title}</h3>

    <p>${content}</p>

    <small>Published on: ${dateTime}</small>

    <br><br>

    <button onclick="shareBlog('${title}', '${content}')">
      Share Blog
    </button>

    <br><br>

    <button onclick="deleteItem(this)">
      Delete Blog
    </button>
  `;

  document.getElementById("blogs").prepend(blog);

  document.getElementById("blogTitle").value = "";
  document.getElementById("blogContent").value = "";
}

/* SHARE BLOG */

function shareBlog(title, content) {
  const text = `${title}\n\n${content}`;

  if (navigator.share) {
    navigator.share({
      title: title,
      text: content,
    });
  } else {
    navigator.clipboard.writeText(text);

    alert("Blog copied to clipboard");
  }
}
