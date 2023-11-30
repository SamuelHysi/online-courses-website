import Router from "../../router";
import LoginModal from "../modal/LoginModal";
import LogoutModal from "../modal/LogoutModal";
import { handleLogin } from "../../services/userService";
import { handleLogout } from "../../services/userService";

const storedObject = JSON.parse(localStorage.getItem("userSession"));
const NavBar = (root) => {
  const navBar = document.createElement("nav");
  navBar.innerHTML = `
  <div>
     <nav class="navbar navbar-light"> 
        <a class="navbar-brand" href="#">
          <img src="../../../public/online-course_symbol.png" width="30" height="30" class="d-inline-block align-top logo" alt="">
         <p class="logo-text">Universal Courses</p>
        </a>

        <a class="nav-link" href="/" id="homeLink">Home</a>
        <a class="nav-link" href="/courses" id="coursesLink">Courses</a>

        <a class="login trigger-btn" id="openModalLink" data-toggle="modal" style="display: ${
          !storedObject ? "block" : "none"
        }">
          <p class="login-text">Login <i class="fa-regular fa-user"></i></p>
        </a>

        <a class="logout trigger-btn" id="openModal" data-toggle="modal" style="display: ${
          storedObject ? "block" : "none"
        }">
          <p class="logout-text">Logout <i class="fa-regular fa-user"></i></p>
        </a>
      </nav>
    </div>
  `;

  root.appendChild(navBar);

  const coursesLink = document.getElementById("coursesLink");

  if (!storedObject) {
    coursesLink.style.display = "none";
  } else {
    coursesLink.style.display = "block";
  }

  document.body.appendChild(LoginModal());
  document.body.appendChild(LogoutModal());

  document
    .getElementById("homeLink")
    .addEventListener("click", function (event) {
      event.preventDefault();
      const path = "/";
      history.pushState({}, "", path);
      Router.router(path, root);
    });

  document
    .getElementById("coursesLink")
    .addEventListener("click", function (event) {
      event.preventDefault();
      const path = "/courses";
      history.pushState({}, "", path);
      Router.router(path, root);
    });

  document
    .getElementById("openModalLink")
    .addEventListener("click", function (event) {
      event.preventDefault();
      $("#loginModal").modal("show");
    });

  document
    .getElementById("openModal")
    .addEventListener("click", function (event) {
      event.preventDefault();
      $("#logoutModal").modal("show");
    });

  function handleLogoutModalCancel() {
    event.preventDefault();
    $("#logoutModal").modal("hide");
  }

  const closeButton = document.querySelector("#loginModal .close");
  closeButton.addEventListener("click", function () {
    event.preventDefault();
    $("#loginModal").modal("hide");
  });

  const closeButtonLogout = document.querySelector("#logoutModal .close");
  closeButtonLogout.addEventListener("click", handleLogoutModalCancel);

  const cancelButtonLogout = document.querySelector(
    "#logoutModal .modal-footer .btn-secondary"
  );
  cancelButtonLogout.addEventListener("click", handleLogoutModalCancel);

  const loginForm = document.getElementById("loginForm");
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    console.log(username);

    handleLogin(username, password);

    const toastMessage = document.getElementById("toast-message");
    const userRoles = JSON.parse(localStorage.getItem("roleOfUser"));
    if (userRoles !== 'ADMIN' || userRoles !== 'USER') {
      toastMessage.style.display = "block";
    } else {
      toastMessage.style.display = "none";
    }
  });

  const logoutButton = document.querySelector(
    "#logoutModal .modal-footer .btn-primary"
  );
  logoutButton.addEventListener("click", function () {
    handleLogout();
    window.location.href = "/";
  });
};

export default NavBar;
