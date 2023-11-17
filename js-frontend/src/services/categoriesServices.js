// // categoriesServices.js

// import { BASE_URL } from "../main";

// const getAllCategories = async () => {
//   const response = await fetch(`${BASE_URL}/categories`);
//   if (!response.ok) {
//     throw new Error('Failed to fetch categories');
//   }
//   return response.json();
// };

// const createCategory = async (categoryData) => {
//   const response = await fetch(`${BASE_URL}/categories`, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(categoryData),
//   });
//   if (!response.ok) {
//     throw new Error('Failed to create a new category');
//   }
//   return response.json();
// };

// export { getAllCategories, createCategory };
