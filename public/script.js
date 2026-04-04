function goToLogin(role) {
  localStorage.setItem("selectedRole", role);
  window.location.href = "login.html";
}

function togglePassword() {
  var password = document.getElementById("password");
  if (password) {
    if (password.type === "password") {
      password.type = "text";
    } else {
      password.type = "password";
    }
  }
}

function toggleSidebar() {
  var sidebar = document.getElementById("sidebar");
  if (sidebar) {
    sidebar.classList.toggle("hide-sidebar");
  }
}

function toggleTopDropdown(id) {
  var allTopDropdowns = document.getElementsByClassName("top-dropdown");
  var i;

  for (i = 0; i < allTopDropdowns.length; i++) {
    if (allTopDropdowns[i].id !== id) {
      allTopDropdowns[i].style.display = "none";
    }
  }

  var currentTopDropdown = document.getElementById(id);
  if (currentTopDropdown) {
    if (currentTopDropdown.style.display === "block") {
      currentTopDropdown.style.display = "none";
    } else {
      currentTopDropdown.style.display = "block";
    }
  }
}

function closeAllTopDropdowns() {
  var allTopDropdowns = document.getElementsByClassName("top-dropdown");
  var i;

  for (i = 0; i < allTopDropdowns.length; i++) {
    allTopDropdowns[i].style.display = "none";
  }
}

function logoutUser() {
  localStorage.removeItem("loggedInUser");
  localStorage.removeItem("loggedInName");
  localStorage.removeItem("selectedRole");
  window.location.href = "login.html";
}

async function loadData(key) {
  try {
    var username = localStorage.getItem("loggedInUser");
    var response = await fetch("/dashboard?username=" + username);
    var result = await response.json();

    var titleBox = document.getElementById("dataTitle");
    var outputBox = document.getElementById("dataOutput");
    var contentText = document.getElementById("contentText");

    if (!result.success) {
      titleBox.innerText = "No Data";
      outputBox.innerHTML = "<p>No data found</p>";
      return;
    }

    var section = result.data[key];

    if (!section) {
      titleBox.innerText = "No Data";
      outputBox.innerHTML = "<p>No data found</p>";
      return;
    }

    titleBox.innerText = section.title;

    if (contentText) {
      contentText.innerText = section.title + " opened";
    }

    var html = "";
    for (var i = 0; i < section.items.length; i++) {
      html += '<div class="data-item">';
      for (var keyName in section.items[i]) {
        html += "<p><b>" + keyName + ":</b> " + section.items[i][keyName] + "</p>";
      }
      html += "</div>";
    }

    outputBox.innerHTML = html;
    closeAllTopDropdowns();
  } catch (error) {
    var outputBox = document.getElementById("dataOutput");
    if (outputBox) {
      outputBox.innerHTML = "<p>Could not load dashboard data</p>";
    }
  }
}

window.onload = function () {
  var loginForm = document.getElementById("loginForm");
  var savedName = localStorage.getItem("loggedInName");
  var welcomeTitle = document.getElementById("welcomeTitle");

  if (welcomeTitle && savedName) {
    welcomeTitle.innerText = "Welcome " + savedName;
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      var username = document.getElementById("username").value.trim();
      var password = document.getElementById("password").value.trim();
      var role = localStorage.getItem("selectedRole") || "student";

      if (username === "" || password === "") {
        alert("Please fill all fields");
        return;
      }

      try {
        var response = await fetch("/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: username,
            password: password,
            role: role
          })
        });

        var result = await response.json();

        if (result.success) {
          localStorage.setItem("loggedInUser", result.user.username);
          localStorage.setItem("loggedInName", result.user.name);
          window.location.href = "dashboard.html";
        } else {
          alert(result.message);
        }
      } catch (error) {
        alert("Cannot connect to server");
      }
    });
  }
};

document.addEventListener("click", function (event) {
  var clickedInsideTopItem = event.target.closest(".top-item");
  if (!clickedInsideTopItem) {
    closeAllTopDropdowns();
  }
});