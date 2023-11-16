import { fetchCourseById, updateCourse } from '../../services/coursesService';

const handleEditCourse = async (idOfCard, editTitle, editCategory, editContent) => {
  try {
    // Fetch the existing course
    const existingCourse = await fetchCourseById(idOfCard);

    // Update the course fields
    existingCourse.title = editTitle;
    existingCourse.category = editCategory; // Update this with the correct value
    existingCourse.content = editContent; // Update other fields as needed

    // Update the course in the database
    await updateCourse(idOfCard, existingCourse);

    // Additional logic for updating the card on the webpage if needed

    // Close the edit modal
    const editModal = document.getElementById('editModal-' + idOfCard);
    const bootstrapEditModal = new bootstrap.Modal(editModal);
    bootstrapEditModal.hide();
  } catch (error) {
    console.error("Error updating course:", error.message);
  }
};

export default handleEditCourse;