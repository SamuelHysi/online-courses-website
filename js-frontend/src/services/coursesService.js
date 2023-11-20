import { BASE_URL } from "../main";
import CourseCard from "../components/course/CourseCard";

const getCourses = async () => {
  const response = await fetch(`${BASE_URL}/courses`, {
    method: "GET",
    credentials: "include",
    "Content-Type": "application/json",
  });
  const courses = await response.json();
  return courses;
};

const createCourse = async (courseData) => {
  const response = await fetch(`${BASE_URL}/courses`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(courseData),
  });

  if (!response.ok) {
    throw new Error("Failed to create a new course");
  }

  return response.json();
};

const updateCourse = async (id, courseData) => {
  const response = await fetch(`${BASE_URL}/courses/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(courseData),
  });

  if (!response.ok) {
    throw new Error(`Failed to update the course with ID ${id}`);
  }

  return response.json();
};

const deleteCourse = async (id) => {
  const response = await fetch(`${BASE_URL}/courses/${id}`, {
    method: "DELETE",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to delete the course with ID ${id}`);
  }
  console.log(`Course with ID ${id} deleted successfully.`);
};

const filterCourses = async (title, category) => {
  try {
    const response = await fetch(
      `${BASE_URL}/courses/search?title=${title}&categoryName=${category}`
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const courses = await response.json();
    return courses.map(({ id, title, category, content }) =>
      CourseCard(id, title, category, content)
    );
  } catch (error) {
    console.error("There was a problem with the fetch operation:", error);
    return null;
  }
};

const displayCourses = async () => {
  try {
    const fetchedCourses = await filterCourses("web", " ");
    console.log(fetchedCourses);
  } catch (error) {
    console.error("Error fetching courses:", error);
  }
};

// displayCourses();

export { getCourses, createCourse, updateCourse, deleteCourse, filterCourses };
