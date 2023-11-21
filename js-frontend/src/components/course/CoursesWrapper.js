import createModal from "../modal/CreateModal";
import Courses from "./Courses";
import CourseCard from "./CourseCard";
import { createCourse, filterCourses } from "../../services/coursesService";
// import { createCategory, getAllCategories } from '../../services/categoriesServices';

const addNewCourse = async (formData, modalInstance) => {
  const { title, category, content } = formData;

  // Create a new course object
  const newCourse = {
    title,
    content,
    category: {
      name: category,
    },
  };

  try {
    // API: Create a new course
    const createdCourse = await createCourse(newCourse);

    // DOM: Create a new CourseCard and append it to the list
    const newCourseCard = CourseCard(
      createdCourse.id,
      createdCourse.title,
      createdCourse.category, // Use the category name from the createdCourse object
      createdCourse.content
    );

    const cardsContainer = document.querySelector(".row-cards");
    const newCardContainer = document.createElement("div");
    newCardContainer.classList.add("col-4");
    newCardContainer.appendChild(newCourseCard);
    cardsContainer.appendChild(newCardContainer);

    // Close the modal after adding a new course
    $("#create-modal").modal("hide");
    modalInstance.remove();
  } catch (error) {
    console.error("Error creating course:", error.message);
  }
};

const CoursesWrapper = async (root) => {
  // API: Get the list of courses
  const courses = await Courses();

  // DOM: Create the course page structure
  const coursePage = document.createElement("div");
  coursePage.innerHTML = `
  <div class="row">
  <div class="searchContainer">
  <div class="goBackButtonContainer">
  <button type="button" class="btn btn-light go-back-btn">Back to courses</button>
  </div>
  <div class="searchCoursesTitleContainer">
  <h3 class="searchCoursesTitle">Search Courses</h3>
  </div>
  <div class="searchBarsContainer">
  <label for="titleSearchBar" class="searchLabel">Title:</label>
  <input type="text" class="searchBar" id="titleSearchBar">
  <label for="categorySearchBar" class="searchLabel">Category:</label>
  <input type="text" class="searchBar" id="categorySearchBar">
  <button id="searchBtn" class="searchBtn">Search</button>
  </div>
  </div>
  <h3 class="listCoursesTitle">List of courses</h3>
  <div class="buttonPlacement">
    <button type="button" class="btn btn-success" id="addCourseBtn">Add Course</button>
  </div>
</div>
<div class="row">
  <div class="col-12">
    <div class="row row-cards">
      ${courses
        ?.map((course) => `<div class="col-4">${course.outerHTML}</div>`)
        .join("")}
    </div>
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


  `;

  // DOM: Append the course page to the root element
  root.appendChild(coursePage);

  // DOM: Add event listener to the "Add Course" button
  const addCourseBtn = document.getElementById("addCourseBtn");
  addCourseBtn.addEventListener("click", () => {
    // Create and show the modal for adding a new course
    createModal(addNewCourse);
    $("#create-modal").modal("show");
  });

  // Search functionality
  const searchBtn = document.getElementById("searchBtn");
  console.log(searchBtn);

  const getSearchValues = () => {
    const title = document.getElementById("titleSearchBar").value;
    const category = document.getElementById("categorySearchBar").value;
    return { title, category };
  };

  const displayFilteredCourses = async (filteredCourses) => {
    try {
      const cardsContainer = document.querySelector(".row-cards");
      cardsContainer.innerHTML = "";
      cardsContainer.innerHTML = `
        <div class="row">
        <div class="col-12">
          <div class="row row-cards">
            ${filteredCourses
              .map((course) => `<div class="col-4">${course.outerHTML}</div>`)
              .join("")}
          </div>
        </div>
      </div>`;
      root.appendChild(cardsContainer);
    } catch (error) {
      console.error("Error displaying courses:", error.message);
    }
  };

  searchBtn.addEventListener("click", async () => {
    try {
      const { title, category } = getSearchValues();
      const filteredCourses = await filterCourses(title, category);
      console.log(filteredCourses);
      await displayFilteredCourses(filteredCourses);
    } catch (error) {
      console.error("Error during search:", error);
    }
  });
};

export default CoursesWrapper;
