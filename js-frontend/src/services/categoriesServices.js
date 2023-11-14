// categoriesServices.js

import { BASE_URL } from "../main";

const getAllCategories = async () => {
  const response = await fetch(`${BASE_URL}/categories`);
  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
  return response.json();
};

const createCategory = async (categoryData) => {
  const response = await fetch(`${BASE_URL}/categories`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(categoryData),
  });
  if (!response.ok) {
    throw new Error('Failed to create a new category');
  }
  return response.json();
};

const getOrCreateCategory = async (categoryData) => {
  const categories = await getAllCategories();
  const existingCategory = categories.find(
    (category) => category.name.toLowerCase() === categoryData.name.toLowerCase()
  );

  if (existingCategory) {
    return existingCategory;
  } else {
    return createCategory(categoryData);
  }
};

export { getAllCategories, createCategory, getOrCreateCategory };
