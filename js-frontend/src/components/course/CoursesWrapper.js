import createModal from "./Modal";
import Courses from "./Courses";
import CourseCard from "./CourseCard";

const addNewCourse = (formData, modalInstance) => {
  const { title, category, content } = formData;

  // Create a new course object
  const newCourse = {
    id: Date.now(), // Assuming unique ID based on timestamp
    title,
    cateory_name: category, // Typo corrected
    content,
  };

  // Create a new CourseCard and append it to the list
  const newCourseCard = CourseCard(newCourse.id, newCourse.title, newCourse.cateory_name, "", newCourse.content);
  const cardsContainer = document.querySelector(".row-cards");
  const newCardContainer = document.createElement("div");
  newCardContainer.classList.add("col-4");
  newCardContainer.appendChild(newCourseCard);
  cardsContainer.appendChild(newCardContainer);

  // Close the modal
  // modalInstance.hide();
};

const CoursesWrapper = async (root) => {
  const courses = await Courses();

  const coursePage = document.createElement("div");
  coursePage.innerHTML = `
    <div class="row">
      <h3 class="listCoursesTitle">List of courses</h3>
      <button type="button" class="btn btn-primary" id="addCourseBtn">Add Course</button>
    </div>
    <div class="row">
      <div class="col-12">
        <div class="row row-cards">
          ${courses.map(course => `<div class="col-4">${course.outerHTML}</div>`).join('')}
        </div>
      </div>
    </div>
  `;

  root.appendChild(coursePage);

  const addCourseBtn = document.getElementById("addCourseBtn");
  addCourseBtn.addEventListener("click", () => {
    createModal(addNewCourse);
    $('#create-modal').modal('show');
  });
};

export default CoursesWrapper;
