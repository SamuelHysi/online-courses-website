import createModal from "./CreateModal";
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
    console.log("Created Course:", createdCourse);

    // DOM: Create a new CourseCard and append it to the list
    const newCourseCard = CourseCard(
      createdCourse.id,
      createdCourse.title,
      createdCourse.category.name, // Use the category name from the createdCourse object
      "",
      createdCourse.content
    );
    const cardsContainer = document.querySelector(".row-cards");
    const newCardContainer = document.createElement("div");
    newCardContainer.classList.add("col-4");
    newCardContainer.appendChild(newCourseCard);
    cardsContainer.appendChild(newCardContainer);

    // Add an event listener to the edit icon in the new card
    // const editIcon = newCardContainer.querySelector(".edit-icon");
    // editIcon.addEventListener("click", () => {
    //   openEditModal(
    //     createdCourse.id,
    //     createdCourse.title,
    //     createdCourse.category.name || '',  // Use the category name from the createdCourse object
    //     createdCourse.content,
    //     (editedFormData) => {
    //       console.log("Edited Data (wrapper):", editedFormData);
    //     }
    //   );
    // });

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
      <h3 class="listCoursesTitle">List of courses</h3>
      <button type="button" class="btn btn-primary" id="addCourseBtn">Add Course</button>
    </div>

    <div class="row">
      <h3 class="searchCoursesTitle">Search Courses</h3>
    </div>

    <div class="searchContainer">
    <label for="titleSearchBar" class="searchLabel">Title:</label>
    <input type="text" class="searchBar" id="titleSearchBar">
    <label for="categorySearchBar" class="searchLabel">Category:</label>
    <input type="text" class="searchBar" id="categorySearchBar">
    <button id="searchBtn" class="searchBtn">Search</button>
    </div>

    <div class="row">
      <div class="col-12">
        <div class="row row-cards">
          ${courses
            .map((course) => `<div class="col-4">${course.outerHTML}</div>`)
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
