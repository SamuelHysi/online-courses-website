import Router from "../../router";
import LoginModal from "../modal/LoginModal";
import { handleLogin } from "../../services/userService";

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

        <a class="login trigger-btn" id="openModalLink" data-toggle="modal" >
          <p class="login-text">Login</p>
          <i class="fa-regular fa-user"></i>
        </a>
      </nav>
    </div>
  `;

  root.appendChild(navBar);

  const coursesLink = document.getElementById("coursesLink");
  const storedObject = JSON.parse(localStorage.getItem('userSession'));
  if (!storedObject) {
    coursesLink.style.display = 'none';
  } else {
    coursesLink.style.display = 'block';
  }

  document.body.appendChild(LoginModal());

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

  // Close modal when the close button is clicked
  const closeButton = document.querySelector("#loginModal .close");
  closeButton.addEventListener("click", function (event) {
    event.preventDefault();
    $("#loginModal").modal("hide");
  });

  const loginForm = document.getElementById("loginForm");

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    console.log(username);

    handleLogin(username, password);
  });
};

export default NavBar;
