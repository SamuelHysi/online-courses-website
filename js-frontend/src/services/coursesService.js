import { BASE_URL } from "../main";

const getCourses = async () => {
  const response = await fetch(`${BASE_URL}/courses`);
  const courses = await response.json();
  return courses;
};

const createCourse = async (courseData) => {
  const response = await fetch(`${BASE_URL}/courses`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(courseData),
  });

  if (!response.ok) {
    throw new Error('Failed to create a new course');
  }

  return response.json();
};

const updateCourse = async (id, courseData) => {
  const response = await fetch(`${BASE_URL}/courses/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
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
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to delete the course with ID ${id}`);
  }
  console.log(`Course with ID ${id} deleted successfully.`);
};

export { getCourses, createCourse, updateCourse, deleteCourse };