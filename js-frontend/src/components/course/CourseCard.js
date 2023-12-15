import $ from "jquery";
import "bootstrap";
import "@popperjs/core";
import DeleteModal from "../modal/DeleteModal";
import UpdateModal from "../modal/UpdateModal";

const userRoles = JSON.parse(localStorage.getItem("roleOfUser"));


const CourseCard = (
  id,
  title,
  category,
  content,
  createdAt,
  author,
  updatedAt
) => {
  const card = document.createElement("div");

  function truncateContent (text, maxLength) {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + "...";
    }
    return text;
  }

  card.innerHTML = `
  <div class="card courses-card custom-card-body" id="card-${id}">
  <div class="card-body">
    <div class="d-flex">
      <div class="flex-shrink text-card">
      <div clas="titleAndcontent">
        <h3>${title}</h3>
        <p>${truncateContent(content, 15)}</p>
      </div>
        <p class="created-at">Created Date: ${formatCreatedAt(createdAt)}</p>
        <p class="updated-at">Updated Date: ${formatUpdatedAt(updatedAt)}</p>
        <p class="author">Author: ${author}</p>
      </div>
      <div class="flex-grow-1 ms-3">
        <p class="course-category text-end">${category.name}</p>
        <div class="d-flex justify-content-end custom-btn">
          <a id="edit-icon" onclick="openUpdateModal(${id})" style="display: ${
            userRoles !== "ADMIN" ? "none" : "block"
          }" ><i class="fa-solid fa-pen-to-square" ></i></a>
          <a id="delete-icon" onclick="openDeleteModal(${id})" style="display: ${
            userRoles !== "ADMIN" ? "none" : "block"
          }"><i class="fa-solid fa-trash-can"></i></a>
        </div>
      </div>
    </div>
  </div>
</div>
  `;

  // Function to format createdAt date
  function formatCreatedAt(createdAt) {
    if (createdAt) {
      const date = new Date(createdAt);
      const options = { day: "numeric", hour: "numeric", minute: "numeric" };
      return new Intl.DateTimeFormat("en-US", options).format(date);
    }
  }

  function formatUpdatedAt(updatedAt) {
    const date = new Date(updatedAt);
    const options = { day: "numeric", hour: "numeric", minute: "numeric" };
    return new Intl.DateTimeFormat("en-US", options).format(date);
  }
 
  window.openDeleteModal = (id) => {
    DeleteModal(id);
    jQuery(`#confirmationModal-${id}`).modal("show");
  }

  window.openUpdateModal = (id) => {
    UpdateModal(id,title,category.name ,content);
    jQuery(`#editModal-${id}`).modal("show");
  }

  return card;
};

export default CourseCard;