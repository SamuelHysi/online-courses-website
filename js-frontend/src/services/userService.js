import { BASE_URL } from "../constants";

export const handleLogin = async (username, password) => {
  try {
    const response = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      const sessionId = data.sessionId;
      const userRole = data.userRole;

      localStorage.setItem("userSession", JSON.stringify(sessionId));
      localStorage.setItem("roleOfUser", JSON.stringify(userRole));
      document.cookie = `JSESSIONID=${sessionId}`;
      location.reload();
    } else {
      const toastMessage = document.getElementById("toast-message");
      const responseText  = await response.text();
      
      if (responseText === 'Bad credentials') {
        toastMessage.style.display = "block";
      } else {
        toastMessage.style.display = "none";
      }
      console.error("Login failed:", responseText);
    }
  } catch (error) {
    console.error("Login failed:", error);
  }
};

export const handleLogout = async () => {
  try {
    const response = await fetch(`${BASE_URL}/logout`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      document.cookie =
        "JSESSIONID=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      localStorage.removeItem("userSession");
    } else {
      console.error("Logout failed:", await response.text());
    }
  } catch (error) {
    console.error("Logout failed:", error);
  }
};