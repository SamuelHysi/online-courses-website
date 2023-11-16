// CourseUtils.js

import createModal from "./CreateModal";

const openEditModal = (id, title, category, content, submitCallback) => {
  const formData = {
    title,
    category,
    content,
  };

  createModal((editedFormData) => {
    // Handle the submission of edited data
    submitCallback(editedFormData);

    // Find the corresponding card in the DOM
    const card = document.getElementById(id);
    if (card) {
      // Update the card content with the edited data
      card.querySelector("h3").textContent = editedFormData.title;
      card.querySelector(".course-category").textContent = editedFormData.category;
      card.querySelector("p").textContent = editedFormData.content;
    }
  });

  // Populate the modal with existing data
  populateModalWithData(formData);
  $('#create-modal').modal('show');
};

const populateModalWithData = (data) => {
  const form = document.getElementById("courseForm");
  Object.entries(data).forEach(([key, value]) => {
    const inputField = form.querySelector(`[name=${key}]`);
    if (inputField) {
      inputField.value = value;
    }
  });
};

export { openEditModal, populateModalWithData };