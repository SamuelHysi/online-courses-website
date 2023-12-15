import {
  createCourse
} from "../../services/coursesService";
import CourseCard from "../course/CourseCard";
import getFormData from '../helpers/helpers';

const addNewCourse = async (formData) => {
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
  } catch (error) {
    console.error("Error creating course:", error.message);
  }
};


const createModal = (initialData = {}) => {
  // Create your modal structure here
  const modal = document.createElement("div");
  modal.innerHTML = `
    <div class="modal" id="create-modal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Add New Course</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form id="courseForm">
              <div class="mb-3">
                <label for="title" class="form-label">Title</label>
                <input type="text" class="form-control" id="title" name="title" required>
              </div>
              <div class="mb-3">
                <label for="category" class="form-label">Category</label>
                <input type="text" class="form-control" id="category"  name="category" required>
              </div>
              <div class="mb-3">
                <label for="content" class="form-label">Content</label>
                <textarea class="form-control" id="content" name="content" required></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `;

// Populate form fields with initial data
Object.keys(initialData).forEach((key) => {
  const inputField = form.querySelector(`[name="${key}"]`);
  if (inputField) {
    inputField.value = initialData[key];
  }
});

  // Attach the modal to the DOM
  document.body.appendChild(modal);

  const createModal = document.getElementById('create-modal');

  // Attach form submission event
  const form = document.getElementById("courseForm");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    addNewCourse(getFormData(form), createModal);
    $('#create-modal').modal('hide');
  });

  document.getElementById("courseForm").reset();
  
};

export default createModal;