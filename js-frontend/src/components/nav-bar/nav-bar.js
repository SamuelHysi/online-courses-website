

const NavBar = (root) => {
  const navBar = document.createElement("nav");
  navBar.innerHTML = `
  <div>
    <nav class="navbar navbar-light">
        <a class="navbar-brand" href="#">
          <img src="../../../public/online-course_symbol.png" width="30" height="30" class="d-inline-block align-top logo" alt="">
         <p class="logo-text">Online Courses</p>
        </a>

        <a class="nav-link" href="#" id="homeLink">Home</a>
        <a class="nav-link" href="#" id="coursesLink">Courses</a>

        <a class="login trigger-btn" id="openModalLink" data-toggle="modal" >
          <p class="login-text">Login</p>
          <i class="fa-regular fa-user"></i>
        </a>
      </nav>
    </div>
    <div id="myModal" class="modal fade">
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
  root.appendChild(navBar);

  const homeLink = document.getElementById("homeLink");
  homeLink.addEventListener("click", (event) => {
    Router.router(event, "/", root);
  });
 
  const coursesLink = document.getElementById("coursesLink");
  coursesLink.addEventListener("click", (event) => {
    Router.router(event, "/courses", root);
  });

  document.addEventListener('DOMContentLoaded', function () {
    const openModalLink = document.getElementById('openModalLink');
  
    openModalLink.addEventListener('click', function () {
      $('#myModal').modal('show');
    });

     // Close modal when the close button is clicked
    const closeButton = document.querySelector('#myModal .close');
    closeButton.addEventListener('click', function () {
      $('#myModal').modal('hide');
    });
  });
};

export default NavBar;
