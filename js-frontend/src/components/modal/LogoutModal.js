import "bootstrap";
import "@popperjs/core";
import { handleLogout } from "../../services/userService";

const LogoutModal = () => {
  const modal = document.createElement("div");
  modal.innerHTML = `
  <div id="logoutModal" class="modal fade">
  <div class="modal-dialog modal-dialog-centered modal-sm">
    <div class="modal-content">
      <div class="modal-header">				
      <h5 class="modal-title">Logout Confirmation</h5>
        <button type="button" id="close" data-dismiss="modal" aria-hidden="true">&times;</button>
      </div>
      <div class="modal-body text-center">
          <p style="margin-top: 20px;">Are you sure you want to log out?</p>
        </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-primary" id="logoutButton" data-dismiss="modal">Logout</button>
        <button type="button" class="btn btn-secondary" id="cancelLogout" data-dismiss="modal">Cancel</button>
      </div>
    </div>
  </div>
</div>
    `;

  function handleLogoutModalCancel(event) {
    event.preventDefault();
    $("#logoutModal").modal("hide");
  }

  const closeButtonLogout = modal.querySelector("#logoutModal #close");
  closeButtonLogout.addEventListener("click", handleLogoutModalCancel);

  const cancelButtonLogout = modal.querySelector(
    "#logoutModal .modal-footer #cancelLogout"
  );
  cancelButtonLogout.addEventListener("click", handleLogoutModalCancel);

  const logoutButton = modal.querySelector(
    "#logoutModal .modal-footer #logoutButton"
  );
  logoutButton.addEventListener("click", function () {
    handleLogout();
    window.location.href = "/";
  });

  return modal;
};

export default LogoutModal;