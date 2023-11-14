import CoursesWrapper from "./components/course/CoursesWrapper";
import WelcomePage from "./components/welcome-page/welcome-page";
 
// router.js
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
 
  function router(event, path, root) {
    event.preventDefault();
    history.pushState({}, "newUrl", path);
    updateContent(root);
  }
 
  function updateContent(root) {
    let route = routes.find((route) => route.path == window.location.pathname);
 
    if (route) {
      route.data(root);
    } else {
      root.innerHTML = "<h1>Page Not Found</h1>";
    }
  }
 
  window.addEventListener("popstate", function () {
    updateContent(root);
  });
 
  window.addEventListener("DOMContentLoaded", function () {
    updateContent(root);
  });
 
  return {
    router,
  };
})();
 
export default Router;