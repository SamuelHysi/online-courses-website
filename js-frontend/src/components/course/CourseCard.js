import $ from "jquery";
import "bootstrap";
import "@popperjs/core";
import { deleteCourse, updateCourse } from "../../services/coursesService";
// import DeleteModal from './DeleteModal';

const CourseCard = (id, title, category, content) => {
  const card = document.createElement("div");

  card.innerHTML = `
  <div class="card courses-card custom-card-body" id="card-${id}">
  <div class="card-body">
    <div class="d-flex">
      <div class="flex-shrink text-card">
        <h3>${title}</h3>
        <p>${content}</p>
      </div>
      <div class="flex-grow-1 ms-3">
        <p class="course-category text-end">${category.name}</p>
        <div class="d-flex justify-content-end custom-btn">
          <a id="edit-icon" data-bs-toggle="modal" data-bs-target="#editModal-${id}"><i class="fa-solid fa-pen-to-square" ></i></a>
          <a id="delete-icon" data-bs-toggle="modal" data-bs-target="#confirmationModal-${id}"><i class="fa-solid fa-trash-can"></i></a>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Deletion Modal -->
<div class="modal fade" id="confirmationModal-${id}" tabindex="-1" aria-labelledby="confirmationModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="confirmationModalLabel">Confirmation</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        Are you sure you want to delete this item?
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
        <button type="button" class="btn btn-danger" onclick="confirmDelete(${id})">Delete</button>
      </div>
    </div>
  </div>
</div>


<!-- Edit Modal -->
    <div class="modal fade" id="editModal-${id}" tabindex="-1" aria-labelledby="editModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="editModalLabel">Edit Course</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form id="editForm-${id}">
              <div class="mb-3">
                <label for="editTitle" class="form-label">Title</label>
                <input type="text" class="form-control" id="editTitle" value="${title}" name="title-${id}">
              </div>
              <div class="mb-3">
                <label for="editCategory" class="form-label">Category</label>
                <input type="text" class="form-control" id="editCategory" value="${category.name}" name="category-${id}">
              </div>
              <div class="mb-3">
                <label for="editContent" class="form-label">Content</label>
                <textarea class="form-control" id="editContent" name="content-${id}">${content}</textarea>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-primary" onclick="saveChanges(${id})">Save</button>
          </div>
        </div>
      </div>
    </div>
  `;

  window.confirmDelete = async (idOfCard) => {
    try {
      console.log("iddddd", idOfCard);
      await deleteCourse(idOfCard); // api call

      const cardToRemove = document.getElementById("card-" + idOfCard);
      cardToRemove.remove();

      // const modalId = '#confirmationModal-' + idOfCard;
      // $(modalId).modal('hide');
      const confirmationModal = document.getElementById(
        "confirmationModal-" + idOfCard
      );
      const bootstrapModal = new bootstrap.Modal(confirmationModal);
      bootstrapModal.hide();
    } catch (error) {
      console.error("Error deleting course:", error.message);
    }
  };

  const getFormData = (idOfCard) => {
    const form = document.getElementById(`editForm-${idOfCard}`);
    const formData = new FormData(form);
    const data = {};

    formData.forEach((value, key) => {
      data[key] = value;
    });

    return data;
  };

  window.saveChanges = async (idOfCard) => {
    console.log("edit id", idOfCard);
    try {
      console.log("edit obj", getFormData(idOfCard));
      let formData = getFormData(idOfCard);
      let editObject = {
        title: formData[`title-${idOfCard}`],
        content: formData[`content-${idOfCard}`],
        category: {
          name: formData[`category-${idOfCard}`],
        },
      };

      // Update the course in the database
      await updateCourse(idOfCard, editObject);

      const cardTitle = document.querySelector(`#card-${idOfCard} h3`);
      const cardCategory = document.querySelector(
        `#card-${idOfCard} .course-category`
      );
      const cardContent = document.querySelector(`#card-${idOfCard} p`);

      cardTitle.textContent = editObject.title;
      cardCategory.textContent = editObject.category.name;
      cardContent.textContent = editObject.content;

      // Hide the edit modal
      const editModal = document.getElementById("editModal-" + idOfCard);
      const bootstrapEditModal = new bootstrap.Modal(editModal);
      bootstrapEditModal.hide();
    } catch (error) {
      console.error("Error updating course:", error.message);
    }
  };

  return card;
};

export default CourseCard;
