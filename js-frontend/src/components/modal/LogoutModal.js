import "bootstrap";
import "@popperjs/core";
const LogoutModal = () => {
  const modal = document.createElement("div");
  modal.innerHTML = `
  <div id="logoutModal" class="modal fade">
  <div class="modal-dialog modal-dialog-centered modal-sm">
    <div class="modal-content">
      <div class="modal-header">				
      <h5 class="modal-title">Logout Confirmation</h5>
        <button type="button" class="close" data-dismiss="modal" aria-hidden="true">&times;</button>
      </div>
      <div class="modal-body text-center">
          <p style="margin-top: 20px;">Are you sure you want to log out?</p>
        </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-primary" data-dismiss="modal">Logout</button>
        <button type="button" class="btn btn-secondary" data-dismiss="modal">Cancel</button>
      </div>
    </div>
  </div>
</div>
    `;

  return modal;
};

export default LogoutModal;
