import $ from 'jquery';
import 'bootstrap';
import '@popperjs/core';
import { deleteCourse } from '../../services/coursesService';

const CourseCard = (id, title, category, date, content) => {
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
          <a><i class="fa-solid fa-pen-to-square edit-icon"></i></a>
          <a id="delete-icon" data-bs-toggle="modal" data-bs-target="#confirmationModal-${id}"><i class="fa-solid fa-trash-can"></i></a>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Confirmation Modal -->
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
  `;

window.confirmDelete = async (idOfCard) => {
  try {
    console.log('iddddd', idOfCard)
    await deleteCourse(idOfCard); // api call

    const cardToRemove = document.getElementById("card-"+idOfCard);
    cardToRemove.remove();

    // const modalId = '#confirmationModal-' + idOfCard;
    // $(modalId).modal('hide');
    const confirmationModal = document.getElementById('confirmationModal-' + idOfCard);
    const bootstrapModal = new bootstrap.Modal(confirmationModal);
    bootstrapModal.hide();
  } catch (error) {
    console.error("Error deleting course:", error.message);
  }
};

  return card;
};

export default CourseCard;
