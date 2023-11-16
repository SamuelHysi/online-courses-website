export const BASE_URL = "http://localhost:8080/api";
import $ from 'jquery';
import 'bootstrap';
import '@fortawesome/fontawesome-free';
import '@popperjs/core';
import "./style.scss";

import CoursesWrapper from "./components/course/CoursesWrapper";
import NavBar from "./components/nav-bar/nav-bar";
import Users from "./components/user/Users";
import WelcomePage from "./components/welcome-page/welcome-page";
import LogInPage from "./components/login-modal/login-modal"
import Courses from './components/course/Courses';
import CourseCard from './components/course/CourseCard';

const root = document.querySelector("#app");
NavBar(root);
// WelcomePage(root);
// LogInPage(root)
CoursesWrapper(root);
// Users(root);
