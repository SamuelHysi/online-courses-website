import CoursesWrapper from "./components/course/CoursesWrapper";
import NavBar from "./components/nav-bar/nav-bar";
import WelcomePage from "./components/welcome-page/welcome-page";

const Router = (function () {
  const routes = [
    {
      path: "/", // homepage
      data: WelcomePage,
    },
    {
      path: "/courses", // course page
      data: CoursesWrapper,
    },
  ];

  let root;

  function router(path) {
    const route = routes.find((route) => route.path === path);

    if (route) {
      root.innerHTML = "";
      NavBar(root);
      route.data(root);
    } else {
      root.innerHTML = "<h1>Page Not Found</h1>";
    }
  }

  function handlePopstate() {
    const path = window.location.pathname;
    router(path);
  }

  return {
    init: function (appRoot) {
      root = appRoot;
      window.addEventListener("DOMContentLoaded", function () {
        NavBar(root);
        handlePopstate();
      });

      window.addEventListener("popstate", handlePopstate);
    },
    router,
  };
})();

export default Router;
