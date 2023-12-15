import { deleteCourse } from '../../services/coursesService';
import 'bootstrap';
import '@popperjs/core';

const DeleteModal = (id) => {
  const deleteModal = document.createElement("div");
  deleteModal.innerHTML = `
  <!-- Deletion Modal -->
  <div class="modal fade" id="confirmationModal-${id}" tabindex="-1">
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
  `
  // Attach the modal to the DOM
  document.body.appendChild(deleteModal);

  window.confirmDelete = async (idOfCard) => {
    try {
      await deleteCourse(idOfCard);
      const cardToRemove = document.getElementById("card-"+idOfCard);
      cardToRemove.remove();
      jQuery(`#confirmationModal-${idOfCard}`).modal('hide');
    } catch (error) {
      console.error("Error deleting course:", error.message);
    }
  };

};

export default DeleteModal;