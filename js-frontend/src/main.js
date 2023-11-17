export const BASE_URL = "http://localhost:8080/api";
import $ from 'jquery';
import 'bootstrap';
import '@fortawesome/fontawesome-free';
import '@popperjs/core';
import "./style.scss";

import Router from "./router";

const root = document.querySelector("#app");
Router.init(root);
