import createModal from "./CreateModal";
import Courses from "./Courses";
import CourseCard from "./CourseCard";
import { createCourse } from '../../services/coursesService';
import { createCategory, getAllCategories } from '../../services/categoriesServices';


const addNewCourse = async (formData, modalInstance) => {
  const { title, category, content } = formData;

  // Create a new course object
  const newCourse = {
    id: null, // Assuming unique ID based on timestamp
    title,
    content,
    category: {
      id: null,
      name: category
    },
    date: new Date().toISOString()
  };

  // DOM: Create a new CourseCard and append it to the list
  const newCourseCard = CourseCard(newCourse.id, newCourse.title, newCourse.category, "", newCourse.content);
  const cardsContainer = document.querySelector(".row-cards");
  const newCardContainer = document.createElement("div");
  newCardContainer.classList.add("col-4");
  newCardContainer.appendChild(newCourseCard);
  cardsContainer.appendChild(newCardContainer);
  
  // API: Function to check if category exists and if not create a new one, after create a course
  const createCourseFn = async (courseData) => {
    const categories = await getAllCategories();
    let isCategoryFound = false;

    for (const category of categories) {
      if (category.name.toLowerCase() === courseData.category.name.toLowerCase()) {
        courseData.category.id = category.id;
        isCategoryFound = true;
        break;
      }
    }
    
    if (!isCategoryFound) {
      const newCategory = await createCategory(courseData.category);
      courseData.category.id = newCategory.id;
    }  

    return createCourse(courseData);
  };
  
  try {
    const createdCourse = await createCourseFn(newCourse);
    console.log('Created Course:', createdCourse);
  } catch (error) {
    console.error('Error creating course:', error.message);
  }


  // // Add an event listener to the edit icon in the new card
  // const editIcon = newCardContainer.querySelector(".edit-icon");
  // editIcon.addEventListener("click", () => {
  //   openEditModal(newCourse.id, newCourse.title, newCourse.category.name, newCourse.content, (editedFormData) => {
  //     // Handle the submission of edited data
  //     // You may want to update the existing card with the edited information
  //     // For simplicity, let's just log the edited data for now
  //     console.log("Edited Data (wrapper):", editedFormData);
  //   });
  // });

  // Close the modal after adding a new course
  $('#create-modal').modal('hide');
  modalInstance.remove();
};

const CoursesWrapper = async (root) => {
  const courses = await Courses();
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

  root.appendChild(coursePage);

  const addCourseBtn = document.getElementById("addCourseBtn");
  addCourseBtn.addEventListener("click", () => {
    createModal(addNewCourse);
    $('#create-modal').modal('show');
  });
};

export default CoursesWrapper;