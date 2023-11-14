// Modal.js

const createModal = (submitCallback, initialData = {}) => {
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
  
    // Initialize the Bootstrap modal
    // const modalInstance = new bootstrap.Modal(modal);
    const createModal = document.getElementById('create-modal');
    
  
    // Attach form submission event
    const form = document.getElementById("courseForm");
    // var form = document.querySelector('form');
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitCallback(getFormData(form), createModal);
      $('#create-modal').modal('hide');
      modal.remove();
    });
  
    // Show the modal
    // createModal.show();
    document.getElementById("courseForm").reset();
    
  };
  
  // Helper function to get form data
  const getFormData = (form) => {
    const formData = new FormData(form);
    const data = {};
    console.log('form', Array.from(new FormData(form)))
    formData.forEach((value, key) => {
      data[key] = value;
    });
    console.log('data', data)
    return data;
  };
  
  export default createModal;
  