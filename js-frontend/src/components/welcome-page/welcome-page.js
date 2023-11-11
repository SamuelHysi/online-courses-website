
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
                        <img src="" />
                        <!-- <iframe
                            class="col-12"
                            width="1000"
                            height="564"
                            src=""
                            frameborder="0"
                            allowfullscreen
                        ></iframe> -->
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
                        <div class="col-4 ceo-container">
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
                        <div class="col-4 ceo-container">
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
                        <div class="col-4 ceo-container">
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
    `;
    root.appendChild(welcome);
  };
  
  export default WelcomePage;
  