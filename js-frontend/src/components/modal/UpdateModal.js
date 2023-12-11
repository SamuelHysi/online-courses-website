import { updateCourse } from '../../services/coursesService';
import getFormData from '../helpers/helpers';
import 'bootstrap';
import '@popperjs/core';

const UpdateModal = (
  id,
  title,
  category,
  content) => {
  const updateModal = document.createElement("div");

  updateModal.innerHTML = `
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
                <input type="text" class="form-control" id="editCategory" value="${
                  category
                }" name="category-${id}">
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
  `
  // Attach the modal to the DOM
  document.body.appendChild(updateModal);
    
  window.saveChanges = async (idOfCard) => {
    try {
      const form = document.getElementById(`editForm-${idOfCard}`);
      let formData = getFormData(form);
      let editObject = {
        title: formData[`title-${idOfCard}`],
        content: formData[`content-${idOfCard}`],
        category: {
          name: formData[`category-${idOfCard}`]
        }
      }
  
      // Update the course in the database
      await updateCourse(idOfCard, editObject);
  
      // Update the card on the webpage
      const cardTitle = document.querySelector(`#card-${idOfCard} h3`);
      const cardCategory = document.querySelector(`#card-${idOfCard} .course-category`);
      const cardContent = document.querySelector(`#card-${idOfCard} p`);
  
      cardTitle.textContent = editObject.title;
      cardCategory.textContent = editObject.category.name;
      cardContent.textContent = editObject.content;
  
      jQuery(`#editModal-${idOfCard}`).modal('hide');
    } catch (error) {
      console.error("Error updating course:", error.message);
    }
  }
};

export default UpdateModal;