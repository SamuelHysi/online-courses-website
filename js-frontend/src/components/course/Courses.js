// import { BASE_URL } from "../../main";
import CourseCard from "./CourseCard";

const Courses = async () => {
  // fetch stuff
  const courses = [
    { id: 1, title: "Cooking", cateory_name: "Indian food", date: "Current date", content: "Top 10 best dishes" },
    { id: 2, title: "Math",  cateory_name: "Trigonometry", date: "Current date", content: "Learn math online" },
    { id: 3, title: "Programming",  cateory_name: "JavaScript", date: "Current date", content: "Quickest way to learn JavaScript" },
    { id: 4, title: "Driving", cateory_name: "Indian food", date: "Current date", content: "Top 10 best dishes" },
    { id: 5, title: "Painting",  cateory_name: "Trigonometry", date: "Current date", content: "Learn math online" },
    { id: 6, title: "English",  cateory_name: "JavaScript", date: "Current date", content: "Quickest way to learn JavaScript" },
  ];
  // const courses = (
  // await fetch(`https://${import.meta.env.BASE_URL}/courses`, {
  //     method: "GET",
  //   })
  // ).json();

  return courses.map(({ id, title, cateory_name, date, content }) => CourseCard(id, title, cateory_name, date, content));
};

export default Courses;
