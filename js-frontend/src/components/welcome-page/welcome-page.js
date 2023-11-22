
const WelcomePage = (root) => {
    const welcome = document.createElement("div");
    welcome.innerHTML = `
    <div class="container">
    <div class="row container-1">
        <div class="col-12">
            <div class="row">
                <div class="col-xl-5 col-lg-6 col-md-12 first-container">
                   
                </div>
                <div class="col-xl-7 col-lg-6 col-md-12 col-sm-12">
                    <div class="row">
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="row">
        <h2 class="title">Most recomended courses</h2>
    </div>
    <div class="row">
        <div class="col-12">
        <div class="row row-cards">
                        <div class="col-4 card-container">
                            <div class="card courses-card">
                                <div class="card-body">
                                    <div class="d-flex ">
                                        <div class="flex-shrink-0 text-card">
                                        <h3>Cooking course</h3>
                                        <p>Learn top 10 best recepies</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-4 card-container">
                            <div class="card courses-card">
                                <div class="card-body">
                                    <div class="d-flex ">
                                        <div class="flex-shrink-0 text-card">
                                            <h3>Math course</h3>
                                            <p>Learn Mathematics Online</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-4 card-container">
                            <div class="card courses-card">
                                <div class="card-body">
                                    <div class="d-flex ">
                                        <div class="flex-shrink-0 text-card">
                                        <h3>JavaScript course</h3>
                                        <p>Be a frontend developer in 2 weeks</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
        </div>
    </div>
</div>

<!-- Overlay div -->
      <div class="universalImg">
        <div class="overlay-text">
          <p>As a mission-driven organization, we're relentlessly pursuing our vision of a world where every learner can access education to unlock their potential, without the barriers of cost or location.</p>
        </div>
      
      </div>

<div class="row row-students">
  <h3 class="listCoursesTitle">From the Universal Course Community</h3>
  <h5 class="listCoursesSubtitle">50+ million people have already joined our Online Course</h5>
  <div class="col-12">
    <div class="row row-cards-community">
      <div class="col-4">
        <div class="card card-community">
          <img src="../../../public/img1.jpg" class="card-img-student" alt="Person 1">
          <div class="card-body">
            <h5 class="card-title">Anika M.</h5>
            <p class="card-text">United States</p>
            <p class="card-text">“If you invest in your education and build your skills, you will see major growth in your career. Just a few months after I began investing in myself, my life has changed in the best way.”</p>
          </div>
        </div>
      </div>
      <div class="col-4">
      <div class="card card-community">
      <img src="../../../public/img2.jpg" class="card-img-student" alt="Person 1">
      <div class="card-body">
        <h5 class="card-title">Charles P.</h5>
        <p class="card-text">France</p>
        <p class="card-text">"An Online Degree  saves time and there’s really lots of overhead when you need to go to campus. If you do it online, you can do it from your home. I was able to complete it."</p>
      </div>
    </div>
      </div>
      <div class="col-4">
      <div class="card card-community">
      <img src="../../../public/img3.webp" class="card-img-student" alt="Person 1">
      <div class="card-body">
        <h5 class="card-title">Aarna S.</h5>
        <p class="card-text">India</p>
        <p class="card-text">“I really enjoyed my courses. The quizzes, videos, and quick labs provided helpful hands-on experience. Learning here has given me the confidence and ability to excel in my career. I love this feeling.”</p>
      </div>
      </div>
    </div>
  </div>
</div>
</div>

<footer class="footer">
<div class="container">
  <div class="row">
    <div class="col-12 text-center">
      <p>&copy; 2023 Universal Course. All rights reserved.</p>
      <p>Contact us: info@universalcourse.com</p>
      
      <!-- Social Media Icons -->
      <div class="social-icons">
        <a href="https://www.instagram.com/your_instagram" target="_blank" rel="noopener noreferrer">
          <i class="fab fa-instagram"></i>
        </a>
        <a href="https://www.facebook.com/your_facebook" target="_blank" rel="noopener noreferrer">
          <i class="fab fa-facebook"></i>
        </a>
        <a href="https://twitter.com/your_twitter" target="_blank" rel="noopener noreferrer">
          <i class="fab fa-twitter"></i>
        </a>
      </div>
    </div>
  </div>
</div>
</footer>





    `;
    root.appendChild(welcome);
  };
  
  export default WelcomePage;
  