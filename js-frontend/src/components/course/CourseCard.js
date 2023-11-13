
const CourseCard = (id, title, cateory_name, date, content) => {
  const card = document.createElement("div");
  card.id = id;

  card.innerHTML = `
      <div class="card courses-card custom-card-body">
          <div class="card-body">
              <div class="d-flex ">
                  <div class="flex-shrink text-card">
                  <h3>${title}</h3>
                  <p>${content}</p>
                  </div>
                  <div class="flex-grow-1 ms-3">
                    <p class="course-category text-end">${cateory_name}</p>
                    <div class="d-flex justify-content-end custom-btn">
                    <i class="fa-solid fa-pen-to-square"></i>
                    <i class="fa-solid fa-trash-can"></i>
                </div> 
                  </div>
              </div>
          </div>
      </div>
      `;

  return card;
};

export default CourseCard;