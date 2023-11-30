import { deleteCourse } from '../../services/coursesService';
import 'bootstrap';
import '@popperjs/core';

const DeleteModal = () => {

  window.confirmDelete = async (idOfCard) => {
    try {
      console.log('iddddd', idOfCard)
      await deleteCourse(idOfCard); // api call
  
      const cardToRemove = document.getElementById("card-"+idOfCard);
      cardToRemove.remove();
  
      location.reload();
    } catch (error) {
      console.error("Error deleting course:", error.message);
    }
  };

};

export default DeleteModal;