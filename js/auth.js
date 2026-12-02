const USERS = [
  { username: "manager", password: "manager123", role: "manager" },
  { username: "staff", password: "staff123", role: "staff" },
  { username: "guest", password: "guest123", role: "guest" }
];

const ROLE_DASHBOARDS = {
  manager: "manager.html",
  staff: "staff.html",
  guest: "guest.html"
};

function getSession() {
  try {
    return JSON.parse(localStorage.getItem("rbac_user"));
  } catch (e) {
    return null;
  }
}

function dashboardPath(role) {
  const file = ROLE_DASHBOARDS[role];
  const onDashboard = window.location.pathname.indexOf("/dashboard/") !== -1;
  return onDashboard ? file : "dashboard/" + file;
}

function currentPageRole() {
  const page = window.location.pathname.split("/").pop();
  if (page === "manager.html") return "manager";
  if (page === "staff.html") return "staff";
  if (page === "guest.html") return "guest";
  return null;
}

const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("error-msg");

    const validUser = USERS.find(
      function (u) {
        return u.username === username && u.password === password;
      }
    );

    if (validUser) {
      localStorage.setItem(
        "rbac_user",
        JSON.stringify({ username: validUser.username, role: validUser.role })
      );
      window.location.href = dashboardPath(validUser.role);
    } else {
      errorMsg.textContent = "Invalid username or password.";
    }
  });
}

const pageRole = currentPageRole();
if (pageRole) {
  const session = getSession();
  if (!session || !session.role) {
    window.location.replace("../index.html");
  } else if (session.role !== pageRole) {
    window.location.replace(dashboardPath(session.role));
  }
}

const userDisplay = document.getElementById("current-user");
if (userDisplay) {
  const session = getSession();
  userDisplay.textContent = session ? session.username : "Guest";
}

function logout() {
  localStorage.removeItem("rbac_user");
  window.location.href = "../index.html";
}
