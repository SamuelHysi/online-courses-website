import createModal from "../modal/CreateModal";
import CourseCard from "./CourseCard";
import "../course/Courses.scss";
import Router from "../../router";
import {
  filterCourses,
  getCategories,
  getCourses
} from "../../services/coursesService";

const Courses = async () => {
  async function fetchData() {
    try {
      const courses = await getCourses();
      return courses?.map(
        ({ id, title, category, content, createdAt, author, updatedAt }) =>
          CourseCard(id, title, category, content, createdAt, author, updatedAt)
      );
    } catch (error) {
      console.error("Error:", error.message);
    }
  }

  return fetchData();
};

const CoursesWrapper = async (root) => {
  const userRoles = JSON.parse(localStorage.getItem("roleOfUser"));

  // API: Get the list of courses
  const courses = await Courses();

  // DOM: Create the course page structure
  const coursePage = document.createElement("div");
  coursePage.innerHTML = `
  <div class="row">
  <div class="searchContainer">
  <div class="goBackButtonContainer">
  <button type="button" class="btn btn-light" id="go-back-btn">Back to courses</button>
  </div>
  <div class="searchCoursesTitleContainer">
  <h3 class="searchCoursesTitle">Search Courses</h3>
  </div>
  <div class="searchBarsContainer">
  <select id="categoryDropdown" class="categoryDropdown">
  </select>
  <input type="text" class="searchBar" id="titleSearchBar" placeholder="Title">
  <button id="searchBtn" class="searchBtn">Search</button>
  </div>
  </div>
  <h3 class="listCoursesTitle">List of courses</h3>
  <div class="buttonPlacement">
    <button type="button" class="btn btn-success" id="addCourseBtn" style="display: ${
      userRoles !== "ADMIN" ? "none" : "block"
    }">Add Course</button>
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
  `;

  // DOM: Append the course page to the root element
  root.appendChild(coursePage);

  // DOM: Add event listener to the "Add Course" button
  const addCourseBtn = document.getElementById("addCourseBtn");
  addCourseBtn.addEventListener("click", () => {
    // Create and show the modal for adding a new course
    createModal();
    $("#create-modal").modal("show");
  });

  // Search functionality
  const searchBtn = document.getElementById("searchBtn");
  const goBackBtn = document.getElementById("go-back-btn");

  const getSearchValues = () => {
    const title = document.getElementById("titleSearchBar").value;
    const category = document.getElementById("categoryDropdown").value;
    return { title, category };
  };

  const populateCategoriesDropdown = async () => {
    try {
      const categories = await getCategories();
      const dropdown = document.getElementById("categoryDropdown");
      categories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category.name;
        option.text = category.name;
        dropdown.appendChild(option);
      });
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  populateCategoriesDropdown();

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
      const goBackBtn = document.getElementById("go-back-btn");
      goBackBtn.style.display = "block";

      const { title, category } = getSearchValues();
      const filteredCourses = await filterCourses(title, category);
      await displayFilteredCourses(filteredCourses);
    } catch (error) {
      console.error("Error during search:", error);
    }
  });

  goBackBtn.addEventListener("click", function (event) {
    document
    .getElementById("go-back-btn")
      event.preventDefault();
      const path = "/courses";
      history.pushState({}, "", path);
      Router.router(path, root);
  });
};

export default CoursesWrapper;