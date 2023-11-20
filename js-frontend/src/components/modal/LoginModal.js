import 'bootstrap';
import '@popperjs/core';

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
              <form action="/examples/actions/confirmation.php" method="post">
                <div class="form-group">
                  <div class="input-group">
                    <span class="input-group-addon"><i class="fa fa-user"></i></span>
                    <input type="text" class="form-control" name="username" placeholder="Username" required="required">
                  </div>
                </div>
                <div class="form-group">
                  <div class="input-group">
                    <span class="input-group-addon"><i class="fa fa-lock"></i></span>
                    <input type="text" class="form-control" name="password" placeholder="Password" required="required">
                  </div>
                </div>
                <div class="form-group btn-group">
                  <button type="submit" class="btn btn-primary btn-block btn-lg">Login</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    `;
    
    return modal;
  };
  
  export default LoginModal;