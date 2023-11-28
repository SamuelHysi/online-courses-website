import createModal from "../modal/CreateModal";
import Courses from "./Courses";
import CourseCard from "./CourseCard";
import {
  createCourse,
  filterCourses,
  getCategories,
} from "../../services/coursesService";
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

const userRoles = JSON.parse(localStorage.getItem("roleOfUser"));

const CoursesWrapper = async (root) => {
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

  // Attach the click event to the document (or a closer parent element)
  document.addEventListener("click", function (event) {
    // Check if the clicked element is the "searchBtn" button
    if (event.target && event.target.id === "searchBtn") {
      // Get the go-back-btn element
      const goBackBtn = document.getElementById("go-back-btn");

      // Set its display style to block
      goBackBtn.style.display = "block";
    }
  });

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
  const goBackBtn = document.getElementById("go-back-btn");
  console.log(searchBtn);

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
      const { title, category } = getSearchValues();
      const filteredCourses = await filterCourses(title, category);
      console.log(filteredCourses);
      await displayFilteredCourses(filteredCourses);
    } catch (error) {
      console.error("Error during search:", error);
    }
  });

  goBackBtn.addEventListener("click", function () {
    location.reload();
  });
};

export default CoursesWrapper;
