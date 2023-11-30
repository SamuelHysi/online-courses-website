import CourseCard from "./CourseCard";
import { getCourses, getCategories } from "../../services/coursesService";

const Courses = async () => {
  async function fetchData() {
    try {
      const courses = await getCourses();
      console.log("Courses:", courses);
      return courses?.map(
        ({ id, title, category, content, createdAt, author, updatedAt }) =>
          CourseCard(id, title, category, content, createdAt, author, updatedAt)
      );
    } catch (error) {
      console.error("Error:", error.message);
    }
  }

  return fetchData();
};

export default Courses;
