import { BASE_URL } from "../../main";
import createModal from "./Modal";
import Courses from "./Courses";
import CourseCard from "./CourseCard";
import { openEditModal } from "./CourseUtils";
import { createCourse } from '../../services/coursesService';


const addNewCourse = async (formData, modalInstance) => {
  const { title, category, content } = formData;

  // Create a new course object
  const newCourse = {
    id: Date.now(), // Assuming unique ID based on timestamp
    title,
    content,
    category: {
      id: null,
      name: category
    },
    date: new Date().toISOString()
  };

  // Create a new CourseCard and append it to the list
  const newCourseCard = CourseCard(newCourse.id, newCourse.title, newCourse.category, "", newCourse.content);
  const cardsContainer = document.querySelector(".row-cards");
  const newCardContainer = document.createElement("div");
  newCardContainer.classList.add("col-4");
  newCardContainer.appendChild(newCourseCard);
  cardsContainer.appendChild(newCardContainer);

  const getAllCategories = async () => {
    const response = await fetch(`${BASE_URL}/categories`);
  
    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }
  
    return response.json();
  };

  const createCategory = async (categoryData) => {
    const response = await fetch(`${BASE_URL}/categories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(categoryData),
    });
  
    if (!response.ok) {
      throw new Error('Failed to create a new category');
    }
  
    return response.json();
  };
  
  const createCourse = async (courseData) => {
    const categories = await getAllCategories();
    let isCategoryFound = false;
    // categories.forEach(category => {
    //   if (category.name.toLowerCase() === courseData.category.name.toLowerCase()) {
    //     courseData.category.id = category.id
    //   } else {
    //     courseData.category.id = newCategory.id;
    //   }
    // });

    for (const category of categories) {
      if (category.name.toLowerCase() === courseData.category.name.toLowerCase()) {
        courseData.category.id = category.id;
        isCategoryFound = true;
        break; // Exit the loop once a match is found
      }
    }
    
    if (!isCategoryFound) {
      // If no match is found, create a new category
      const newCategory = await createCategory(courseData.category);
      courseData.category.id = newCategory.id;
    }
    // // Check if the category ID is provided; if not, create a new category
    // if (!courseData.category.id) {
    //   // Create a new category
    //   const newCategory = await createCategory(courseData.category);
    //   courseData.category.id = newCategory.id;
    // }
  
    // Now, you have the category ID; proceed to create the course
    const response = await fetch(`${BASE_URL}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(courseData),
    });
  
    if (!response.ok) {
      throw new Error('Failed to create a new course');
    }
  
    return response.json();
  };

  
try {
  const createdCourse = await createCourse(newCourse);
  console.log('Created Course:', createdCourse);
} catch (error) {
  console.error('Error creating course:', error.message);
}

  // // Fetch Data
  // const createdCourse = await createCourse(newCourse);
  // console.log('Created Course:', createdCourse);




  // Add an event listener to the edit icon in the new card
  const editIcon = newCardContainer.querySelector(".edit-icon");
  editIcon.addEventListener("click", () => {
    openEditModal(newCourse.id, newCourse.title, newCourse.category.name, newCourse.content, (editedFormData) => {
      // Handle the submission of edited data
      // You may want to update the existing card with the edited information
      // For simplicity, let's just log the edited data for now
      console.log("Edited Data (wrapper):", editedFormData);
    });
  });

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
