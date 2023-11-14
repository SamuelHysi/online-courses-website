// CourseCard.js

import { openEditModal } from "./CourseUtils";

const CourseCard = (id, title, category, date, content) => {
  const card = document.createElement("div");
  card.id = id;

  card.innerHTML = `
    <div class="card courses-card custom-card-body">
      <div class="card-body">
        <div class="d-flex">
          <div class="flex-shrink text-card">
            <h3>${title}</h3>
            <p>${content}</p>
          </div>
          <div class="flex-grow-1 ms-3">
            <p class="course-category text-end">${category.name}</p>
            <div class="d-flex justify-content-end custom-btn">
              <i class="fa-solid fa-pen-to-square edit-icon"></i>
              <i class="fa-solid fa-trash-can"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Get the edit icon and add an event listener
  const editIcon = card.querySelector(".edit-icon");
  editIcon.addEventListener("click", () => {
    openEditModal(id, title, category, content, (editedFormData) => {
      // Handle the submission of edited data
      // You may want to update the existing card with the edited information
      // For simplicity, let's just log the edited data for now
      console.log("Edited Data (card):", editedFormData);
    });
  });

  return card;
};

export default CourseCard;
