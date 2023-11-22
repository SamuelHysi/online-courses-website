console.log("Script loaded");
import { BASE_URL } from "../main";

export const handleLogin = async (username, password) => {
  try {
    console.log(username);
    console.log("Request JSON body:", JSON.stringify({ username, password }));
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

    console.log("Response status:", response.status);

    if (response.ok) {
      const data = await response.json();
      const sessionId = data.sessionId;
      const userRole = data.userRole;
      console.log(data);

      localStorage.setItem("userSession", JSON.stringify(sessionId));
      localStorage.setItem("roleOfUser", JSON.stringify(userRole));
      console.log(
        "localstorage",
        localStorage.setItem("userSession", JSON.stringify(sessionId))
      );
      console.log("Session ID:", sessionId);
      document.cookie = `JSESSIONID=${sessionId}`;
      location.reload();
    } else {
      console.error("Login failed:", await response.text());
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
