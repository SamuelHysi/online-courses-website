console.log("Script loaded");
import { BASE_URL } from "../main";

const Users = async (root) => {
  try {
    const response = await fetch(`${BASE_URL}/users`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
  } catch (error) {
    console.error("Error fetching users:", error);
  }
};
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
      try {
        const data = await response.json();
        const sessionId = data.sessionId;
        console.log("Session ID:", sessionId);
        document.cookie = `JSESSIONID=${sessionId}`;
      } catch (jsonError) {
        console.error("Failed to parse JSON:", jsonError);
      }
    } else {
      console.error("Login failed:", await response.text());
    }
  } catch (error) {
    console.error("Login failed:", error);
  }
};

export default Users;
