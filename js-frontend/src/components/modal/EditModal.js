import { updateCourse } from '../../services/coursesService';
import 'bootstrap';
import '@popperjs/core';

const UpdateModal = () => {

    const getFormData = (idOfCard) => {
        const form = document.getElementById(`editForm-${idOfCard}`);
        const formData = new FormData(form);
        const data = {};
      
        formData.forEach((value, key) => {
          data[key] = value;
        });
      
        return data;
      };
      
      window.saveChanges = async (idOfCard) => {
        console.log('edit id', idOfCard)
        try {
          console.log('edit obj', getFormData(idOfCard))
          let formData = getFormData(idOfCard);
          let editObject = {
            title: formData[`title-${idOfCard}`],
            content: formData[`content-${idOfCard}`],
            category: {
              name: formData[`category-${idOfCard}`]
            }
          }
      
          // Update the course in the database
          await updateCourse(idOfCard, editObject);
      
          // Update the card on the webpage
          const cardTitle = document.querySelector(`#card-${idOfCard} h3`);
          const cardCategory = document.querySelector(`#card-${idOfCard} .course-category`);
          const cardContent = document.querySelector(`#card-${idOfCard} p`);
      
          cardTitle.textContent = editObject.title;
          cardCategory.textContent = editObject.category.name;
          cardContent.textContent = editObject.content;
      
          location.reload();
        } catch (error) {
          console.error("Error updating course:", error.message);
        }
      }
    };

export default UpdateModal;