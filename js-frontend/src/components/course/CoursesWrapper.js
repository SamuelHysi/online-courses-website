import createModal from "./CreateModal";
import Courses from "./Courses";
import CourseCard from "./CourseCard";
import { createCourse } from '../../services/coursesService';
// import { createCategory, getAllCategories } from '../../services/categoriesServices';


const addNewCourse = async (formData, modalInstance) => {
  const { title, category, content } = formData;

  // Create a new course object
  const newCourse = {
    title,
    content,
    category: {
      name: category
    },
  };

  try {
    // API: Create a new course
    const createdCourse = await createCourse(newCourse);
    console.log('Created Course:', createdCourse);

    // DOM: Create a new CourseCard and append it to the list
    const newCourseCard = CourseCard(
      createdCourse.id,
      createdCourse.title,
      createdCourse.category.name,  // Use the category name from the createdCourse object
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
    $('#create-modal').modal('hide');
    modalInstance.remove();
  } catch (error) {
    console.error('Error creating course:', error.message);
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
      <div class="col-12">
        <div class="row row-cards">
          ${courses.map(course => `<div class="col-4">${course.outerHTML}</div>`).join('')}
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
    $('#create-modal').modal('show');
  });
};

export default CoursesWrapper;