import "bootstrap";
import "@popperjs/core";
import { handleLogin } from "../../services/userService";

const LoginModal = () => {
  const modal = document.createElement("div");
  modal.innerHTML = `
      <div id="loginModal" class="modal fade">
        <div class="modal-dialog modal-login">
          <div class="modal-content">
            <div class="modal-header">				
              <h4 class="modal-title">Login</h4>
              <button type="button" class="close" data-dismiss="modal" aria-hidden="true">&times;</button>
            </div>
            <div class="modal-body">
            <form id="loginForm" >
            <div class="form-group">
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-user"></i></span>
                <input id="username" type="text" class="form-control" name="username" placeholder="Username" required="required">
              </div>
            </div>
            <div class="form-group">
              <div class="input-group">
                <span class="input-group-addon"><i class="fa fa-lock"></i></span>
                <input id="password" type="password" class="form-control" name="password" placeholder="Password" required="required">
              </div>
            </div>
            <div id="toast-message" style="display: none;">
              <p>Username or Password is incorrect!</p>
            </div>
            <div class="form-group btn-group">
              <button id="login" type="submit" class="btn btn-primary btn-block btn-lg">Login</button>
            </div>
          </form>
            </div>
          </div>
        </div>
      </div>
    `;

  const closeButton = modal.querySelector("#loginModal .close");
  closeButton.addEventListener("click", function (event) {
    event.preventDefault();
    $("#loginModal").modal("hide");
  });

  const loginForm = modal.querySelector("#loginForm");
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    handleLogin(username, password);
  });

  return modal;
};

export default LoginModal;