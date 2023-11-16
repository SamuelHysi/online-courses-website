import $ from 'jquery';
import 'bootstrap';


import { deleteCourse } from '../../services/coursesService';

const deleteModal = (id) => {
    const deleteModal = document.createElement("div");
    deleteModal.innerHTML = `
    <div class="modal delete-modal" id="deleteConfirmationModal" tabindex="-1" role="dialog">
        <div class="modal-dialog" role="document">
        <div class="modal-content">
            <div class="modal-header">
            <h5 class="modal-title">Confirm Deletion</h5>
            <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
            </button>
            </div>
            <div class="modal-body">
            <p>Are you sure you want to delete this course?</p>
            </div>
            <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="close-btn" data-dismiss="delete-modal">Cancel</button>
            <button type="button" class="btn btn-danger" id="confirmDeleteBtn">Delete</button>
            </div>
        </div>
        </div>
    </div>
    `;
  
  
    // Attach the modal to the DOM
    // document.body.appendChild(deleteModal);
    $('#deleteConfirmationModal').modal('show');
  

    const deleteModalBtn = document.getElementById('confirmDeleteBtn');
    deleteModalBtn.addEventListener('click', function () {
        deleteCourse(id);
       $('#deleteConfirmationModal').modal('hide');
     });
  

     // Close modal when the close button is clicked
     const closeButton = document.getElementById('close-btn');
     closeButton.addEventListener('click', function () {
       $('#deleteConfirmationModal').modal('hide');
     });
    return deleteModal;
  };
  
  export default deleteModal;
  