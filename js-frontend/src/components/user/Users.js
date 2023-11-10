import { BASE_URL } from "../../main";

const Users = async (root) => {
  try {
    const response = await fetch(`${BASE_URL}/users`, { method: "GET", credentials: "include" });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const user = await response.text();
    const userDiv = document.createElement("div");
    userDiv.textContent = user;
    root.appendChild(userDiv);
  } catch (error) {
    console.error("Error fetching users:", error);
  }
};

export default Users;
