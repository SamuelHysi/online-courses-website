import $ from "jquery";
import "bootstrap";
import "@popperjs/core";
import DeleteModal from "../modal/DeleteModal";
import UpdateModal from "../modal/EditModal";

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
          <a id="edit-icon" data-bs-toggle="modal" data-bs-target="#editModal-${id}" style="display: ${
            userRoles !== "ADMIN" ? "none" : "block"
          }" ><i class="fa-solid fa-pen-to-square" ></i></a>
          <a id="delete-icon" data-bs-toggle="modal" data-bs-target="#confirmationModal-${id}" style="display: ${
            userRoles !== "ADMIN" ? "none" : "block"
          }"><i class="fa-solid fa-trash-can"></i></a>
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
                <input type="text" class="form-control" id="editCategory" value="${
                  category.name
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
  `;

  // Function to format createdAt date
  function formatCreatedAt(createdAt) {
    if (createdAt) {
      const date = new Date(createdAt);
      console.log("date", date);
      console.log("createdAt", createdAt);
      const options = { day: "numeric", hour: "numeric", minute: "numeric" };
      return new Intl.DateTimeFormat("en-US", options).format(date);
    }
  }

  function formatUpdatedAt(updatedAt) {
    // if (updatedAt) {
    const date = new Date(updatedAt);
    console.log("date", date);
    console.log("updatedAt", updatedAt);
    const options = { day: "numeric", hour: "numeric", minute: "numeric" };
    return new Intl.DateTimeFormat("en-US", options).format(date);
    // }
  }

  DeleteModal();

  UpdateModal();

  return card;
};

export default CourseCard;
