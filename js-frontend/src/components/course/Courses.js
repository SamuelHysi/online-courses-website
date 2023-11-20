import CourseCard from "./CourseCard";
import { getCourses } from "../../services/coursesService";

const Courses = async () => {
  async function fetchData() {
    try {
      const courses = await getCourses();
      console.log("Courses:", courses);
      return courses.map(({ id, title, category, date, content }) =>
        CourseCard(id, title, category, date, content)
      );
    } catch (error) {
      console.error("Error:", error.message);
    }
  }

  return fetchData();
};

export default Courses;
