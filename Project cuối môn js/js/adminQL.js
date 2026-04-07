// const movies = [
//   {
//     "id":1,
//     "title": "Dune: Part Two",
//     "titleVi": "Dune: Hành Tinh Cát - Phần 2",
//     "genres": "Hành động",
//     "duration": 166,
//     "releaseDate": "01/03/2024",
//     "status": 1,
//     "posterUrl": "../pic/Dune Poster.png",        
//     "description": "...",
//     "ticketPrice": 95000
//   },
//   {
//     "id":2,
//     "title": "Kung Fu Panda 4",
//     "titleVi": "Kung Fu Panda 4",
//     "genres": "Hoạt hình",
//     "duration": 94,
//     "releaseDate": "08/03/2024",
//     "status": 1,
//     "posterUrl": "../pic/Kung Fu Panda Poster.png",
//     "description": "...",
//     "ticketPrice": 80000
//   },
//   {
//     "id":3,
//     "title": "Godzilla x Kong: The New Empire",
//     "titleVi": "Godzilla x Kong: Đế Chế Mới",
//     "genres": "Hành động",
//     "duration": 115,
//     "releaseDate": "29/03/2024",
//     "status": 2,
//     "posterUrl": "../pic/Godzilla Poster.png",
//     "description": "...",
//     "ticketPrice": 80000
//   },
//   {
//     "id":4,
//     "title": "Mai",
//     "titleVi": "Mai",
//     "genres": "Lãng mạn",
//     "duration": 113,
//     "releaseDate": "10/02/2024",
//     "status": 0,
//     "posterUrl": "../pic/Mai Poster.png",
//     "description": "...",
//     "ticketPrice": 80000
//   },
//   {
//     "id":5,
//     "title": "Exhuma",
//     "titleVi": "Exhuma: Quật Mộ Trùng Ma",
//     "genres": "Kinh dị",
//     "duration": 134,
//     "releaseDate": "15/03/2024",
//     "status": 1,
//     "posterUrl": "../pic/Exhuma Poster.png",
//     "description": "...",
//     "ticketPrice": 80000
//   }
// ];
// localStorage.setItem("movies",JSON.stringify(movies));
let movies=JSON.parse(localStorage.getItem("movies"))||[];
document.querySelector(".logout-btn").addEventListener("click",(e)=>{
    e.preventDefault();
    logoutJs();
})
function logoutJs(){
      document.getElementById("logoutModal").style.display = "flex";
}
function logout() {
  window.location.href = "login.html";
}
function closeModal() {
  document.getElementById("logoutModal").style.display = "none";
}
document.getElementById("ticket-admin").addEventListener("click",(e)=>{
  e.preventDefault();
  document.location.href="adminQLV.html"
})
document.getElementById("film-admin").addEventListener("click",(e)=>{
  e.preventDefault();
  document.location.href="adminQL.html"
})
let currentFilter = "all"; 
let filteredMovies = [...movies]; 
const itemsPerPage = 5;
let currentPage = 1;


  function getTotalPages() {
  return Math.ceil(filteredMovies.length / itemsPerPage);
}

  function renderTable() {
   const start = (currentPage - 1) * itemsPerPage;  
   const end   = start + itemsPerPage;            
   const data  = filteredMovies.slice(start, end);

  let str = "";

  for(let i=0;i<data.length;i++){
    let statusText = "", statusClass = "";
    switch (data[i].status) {
      case 0: statusText = "Đã chiếu";   statusClass = "s-ended";   break;
      case 1: statusText = "Đang chiếu"; statusClass = "s-playing"; break;
      case 2: statusText = "Sắp chiếu";  statusClass = "s-coming";  break;
    }

    str += `
      <tr>
        <td><img class="film-poster" src="${data[i].posterUrl}"></td>
        <td>
          <div class="film-title">${data[i].title}</div>
          <div class="film-sub">${data[i].titleVi}</div>
        </td>
        <td>${data[i].genres}</td>
        <td>${data[i].duration} phút</td>
        <td>${data[i].releaseDate}</td>
        <td><span class="status ${statusClass}">${statusText}</span></td>
        <td>
          <button class="btn-icon" title="Sửa" onclick="editFilm(${data[i].id})">
            <img src="../pic/Container.png">
          </button>
          <button class="btn-icon btn-del" title="Xóa" onclick="deleteFilm(${data[i].id})">
            <img src="../pic/Icon (11).png">
          </button>
        </td>
      </tr>
    `;
  
}
  document.querySelector(".tbody").innerHTML = str;
}


function renderPagination() {
  const totalPages = getTotalPages(); 


  const start = (currentPage - 1) * itemsPerPage + 1;
  const end   = Math.min(currentPage * itemsPerPage, filteredMovies.length);
  document.querySelector(".page-info").innerHTML =
    `Hiển thị <b>${start}–${end}</b> trên <b>${filteredMovies.length}</b> phim`;


  let pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1            || 
      i === totalPages   ||  
      i === currentPage  || 
      i === currentPage - 1 ||  
      i === currentPage + 1    
    ) {
      pages.push(i);
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      pages.push("...");
    }
  }


  let html = "";

  html += `<button class="pager" id="btn-prev" ${currentPage === 1 ? "disabled" : ""}>&lsaquo;</button>`;

  for (let p of pages) {
    if (p === "...") {
      html += `<button class="pager" disabled>…</button>`;
    } else {
      html += `<button class="pager ${p === currentPage ? "active" : ""}" data-page="${p}">${p}</button>`;
    }
  }

  html += `<button class="pager" id="btn-next" ${currentPage === totalPages ? "disabled" : ""}>&rsaquo;</button>`;

  document.querySelector(".page-btns").innerHTML = html;

  document.getElementById("btn-prev").onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderTable();
      renderPagination();
    }
  };
  document.getElementById("btn-next").onclick = () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderTable();
      renderPagination();
    }
  };
  document.querySelectorAll(".pager[data-page]").forEach(btn => {
    btn.onclick = () => {
      currentPage = parseInt(btn.dataset.page);
      renderTable();
      renderPagination();
    };
  });
}
renderTable();
renderPagination();
document.querySelector(".addFilm").addEventListener("click",(e)=>{
  e.preventDefault();
  addFilm();
})
function addFilm(){
  document.getElementById("addFilmModal").style.display="flex";
}
function previewImage() {
  let file = document.getElementById("imageFile").files[0];
  let reader = new FileReader();
  reader.onload = function(e) {
    let preview = document.getElementById("imagePreview");
    preview.src = e.target.result;
    preview.style.display = "block";

    document.getElementById("imageUrl").value = e.target.result;
  }
  reader.readAsDataURL(file);
}
function addMovie(){
  let nextId = movies.length > 0 ? Math.max(...movies.map(m => m.id)) + 1 : 1;
  let name=document.getElementById("film-name").value;
  let genre=document.getElementById("genre").value;
  let date=document.getElementById("film-date").value;
  let duration=document.getElementById("film-duration").value;
  let price=document.getElementById("film-price").value;
  let  description=document.getElementById("film-description").value;
  let status=parseInt(document.getElementById("status").value);
  let posterUrl=document.getElementById("imageUrl").value;
document.querySelectorAll(".error").forEach(el => el.textContent = "");
let isValid = true;
function showError(id, text) {
  document.getElementById(id).textContent = text;
  isValid = false;
}
if (!name){
     showError("error-name",        "Tên phim không được để trống");}
if (!genre){showError("error-genre",       "Thể loại không được để trống");}                                  
if (!duration || isNaN(duration) || duration <= 0 ||duration >=250){ showError("error-duration", "Thời lượng không hợp lệ");}
if (!date || isNaN(new Date(date))){showError("error-date",        "Ngày khởi chiếu không hợp lệ");}          
if (isNaN(status)){showError("error-status",      "Trạng thái không hợp lệ");}                           
if (!price || isNaN(price) || price <= 0){showError("error-price",       "Giá vé không được để trống");}    
if (!description){showError("error-description", "Mô tả không được để trống");}                         
if (!isValid) return;
  let newFilm={
    id:nextId++,
    title:name,
    titleVi:name,
    genres:genre,
    duration,
    releaseDate:date,
    status,
    posterUrl,
    description,
    ticketPrice:price,
  }
  movies.push(newFilm);
  localStorage.setItem("movies",JSON.stringify(movies));
  renderTable();
  renderPagination();
   document.getElementById("addFilmModal").style.display="none";
}
isEdit=null;
function editFilm(id){
   document.getElementById("updateFilmModal").style.display="flex";
   let result=movies.find(p=>p.id==id);
     isEdit=id;
   if (!result) {
        console.error("Không tìm thấy phim với id = " + id);
        alert("Không tìm thấy phim!");
        return;
    }
   document.getElementById("update-name").value=result.titleVi;
   document.getElementById("update-duration").value=result.duration;
    document.getElementById("update-date").value = result.releaseDate.split("/").reverse().join("-");
   document.getElementById("update-description").value=result.description;
   document.getElementById("update-image").value=result.posterUrl;
   document.getElementById("update-status").value=result.status;
   document.getElementById("update-price").value=result.ticketPrice;
   document.getElementById("update-genre").value=result.genres;
}
function updateFilm(){
  let result=movies.find(p=>p.id===isEdit);
  let name=document.getElementById("update-name").value;
  let genre=document.getElementById("update-genre").value;
  let date=document.getElementById("update-date").value;
  let duration=document.getElementById("update-duration").value;
  let price=document.getElementById("update-price").value;
  let  description=document.getElementById("update-description").value;
  let status=parseInt(document.getElementById("update-status").value);
  let posterUrl=document.getElementById("update-image").value;
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  let isValid = true;
  
function showError(id, text) {
  document.getElementById(id).textContent = text;
  isValid = false;
}
if (!name){
     showError("error-name",        "Tên phim không được để trống");}
if (!genre){showError("error-genre",       "Thể loại không được để trống");}                                  
if (!duration || isNaN(duration) || duration <= 0){ showError("error-duration", "Thời lượng không hợp lệ");}
if (!date || isNaN(new Date(date))){showError("error-date",        "Ngày khởi chiếu không hợp lệ");}          
if (isNaN(status)){showError("error-status",      "Trạng thái không hợp lệ");}                           
if (!price || isNaN(price) || price <= 0){showError("error-price",       "Giá vé không được để trống");}    
if (!description){showError("error-description", "Mô tả không được để trống");}                         
if (!isValid) return;
  if(result){
    result.title=name;
    result.titleVi=name;
    result.genres=genre;
    result.duration=duration;
    result.releaseDate=date;
    result.status=status;
    result.posterUrl=posterUrl;
    result.description=description;
    result.ticketPrice=price;
  }
  renderTable();
  renderPagination();
  renderCategory()
    filterByCategory(currentFilter);
  localStorage.setItem("movies",JSON.stringify(movies));
   document.getElementById("updateFilmModal").style.display="none";
}
function closeAdd(){
    document.querySelector("#addFilmModal").style.display = "none";
}
function closeUpdate(){
    document.querySelector("#updateFilmModal").style.display = "none";
}
document.getElementById("searchFilm").addEventListener("input",(e)=>{
    e.preventDefault();
    searchFilm();
})
function searchFilm() {
  let search = document.getElementById("searchFilm").value.toLowerCase().trim();
  if (search === "") {
    renderTable();
    renderPagination();
    return;
  }
  let result = movies.filter(p => p.title.toLowerCase().includes(search));
  let str = "";
  for (let data of result) {
    let statusText = "", statusClass = "";
    switch (data.status) {
      case 0: statusText = "Đã chiếu";   statusClass = "s-ended";   break;
      case 1: statusText = "Đang chiếu"; statusClass = "s-playing"; break;
      case 2: statusText = "Sắp chiếu";  statusClass = "s-coming";  break;
    }
    str += `
      <tr>
        <td><img class="film-poster" src="${data.posterUrl}"></td>
        <td>
          <div class="film-title">${data.title}</div>
          <div class="film-sub">${data.titleVi}</div>
        </td>
        <td>${data.genres}</td>
        <td>${data.duration} phút</td>
        <td>${data.releaseDate}</td>
        <td><span class="status ${statusClass}">${statusText}</span></td>
        <td>
          <button class="btn-icon" title="Sửa" onclick="editFilm(${data.id})">
            <img src="../pic/Container.png">
          </button>
          <button class="btn-icon btn-del" title="Xóa" onclick="deleteFilm(${data.id})">
            <img src="../pic/Icon (11).png">
          </button>
        </td>
      </tr>
    `;
  }
  document.querySelector(".tbody").innerHTML = str;
}
let currentDeleteId = null;
function deleteFilm(id) {
  for (let i = 0; i < movies.length; i++) {
    if (movies[i].id == id) {
      currentDeleteId = id; 
      document.getElementById("deleteFilm").style.display = "flex";
    }
  }
}
function deleteMovie() {
  for (let i = 0; i < movies.length; i++) {
    if (movies[i].id == currentDeleteId) { 
      movies.splice(i, 1);
      break;
    }
  }
  renderTable();
  renderPagination();
  document.getElementById("deleteFilm").style.display = "none";
  localStorage.setItem("movies", JSON.stringify(movies));
  currentDeleteId = null; 
}
function closeDelete() {
  document.getElementById("deleteFilm").style.display = "none";
  currentDeleteId = null; 
}
function renderCategory(){
  let showing=movies.filter(p=>p.status==1);
  let coming=movies.filter(p=>p.status==2);
  let ended=movies.filter(p=>p.status==0);
  let str="";
    str+=`
    <button class="tab active" onclick="setActive(this, 'all')">Tất cả (${movies.length})</button>
    <button class="tab" onclick="setActive(this, 'showing')">Đang chiếu (${showing.length})</button>
    <button class="tab" onclick="setActive(this, 'coming')">Sắp chiếu (${coming.length})</button>
    <button class="tab" onclick="setActive(this, 'ended')">Đã chiếu (${ended.length})</button>
`
  document.querySelector(".tabs").innerHTML=str;
}
renderCategory()

function filterByCategory(category) {
  currentFilter = category; // Lưu lại tab đang chọn
  if (category === "all")          filteredMovies = [...movies];
  else if (category === "showing") filteredMovies = movies.filter(p => p.status == 1);
  else if (category === "coming")  filteredMovies = movies.filter(p => p.status == 2);
  else if (category === "ended")   filteredMovies = movies.filter(p => p.status == 0);
  
  currentPage = 1; 
  renderTable();
  renderPagination(); 
}
function setActive(p,category){
  document.querySelectorAll(".tab").forEach(tab=>tab.classList.remove('active'))
  p.classList.add('active');
  filterByCategory(category);
}

