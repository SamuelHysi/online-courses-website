import CourseCard from "./CourseCard";
import { getCourses } from "../../services/coursesService";

const Courses = async () => {
  // fetch stuff
  const courses = [
    {
      id: 1,
      title: "Cooking",
      cateory_name: "Indian food",
      date: "Current date",
      content: "Top 10 best dishes",
    },
    {
      id: 2,
      title: "Math",
      cateory_name: "Trigonometry",
      date: "Current date",
      content: "Learn math online",
    },
    {
      id: 3,
      title: "Programming",
      cateory_name: "JavaScript",
      date: "Current date",
      content: "Quickest way to learn JavaScript",
    },
    {
      id: 4,
      title: "Driving",
      cateory_name: "Indian food",
      date: "Current date",
      content: "Top 10 best dishes",
    },
    {
      id: 5,
      title: "Painting",
      cateory_name: "Trigonometry",
      date: "Current date",
      content: "Learn math online",
    },
    {
      id: 6,
      title: "English",
      cateory_name: "JavaScript",
      date: "Current date",
      content: "Quickest way to learn JavaScript",
    },
  ];

  // async function fetchData() {
  //   try {
  //     const courses = await getCourses();
  //     console.log('Courses:', courses);
  //     return courses.map(({ id, title, category, date, content }) => CourseCard(id, title, category, date, content));

  //   } catch (error) {
  //     console.error('Error:', error.message);
  //   }
  // }
  return courses.map(({ id, title, cateory_name, date, content }) =>
    CourseCard(id, title, cateory_name, date, content)
  );
  // return fetchData();
};

export default Courses;
