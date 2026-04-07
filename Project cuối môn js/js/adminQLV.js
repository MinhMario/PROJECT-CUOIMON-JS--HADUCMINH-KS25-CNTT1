// const tickets = [
//   {
//     id: 1001,
//     ticketCode: "VE-1001",
//     customerName: "Nguyễn Văn A",
//     customerPhone: "0987654321",
//     movieId: 1,
//     movieTitle: "Dune: Hành Tinh Cát - Phần 2",
//     showDate: "2026-03-15",
//     showTime: "10:00",
//     seats: ["F12", "F13"],
//     seatCount: 2,
//     pricePerSeat: 90000,
//     totalAmount: 180000,
//     paymentMethod: 0, // 0: "Tiền mặt", 1: "Chuyển khoản", 2: "Thẻ ngân hàng", 3: "Ví điện tử", 4: "Khác"
//     paymentStatus: true,
//     createdAt: "2026-03-10T14:30:00Z",
//     note: "Khách yêu cầu ghế gần lối đi",
//     statusDisplay: "Đã Thanh Toán"
//   },
//   {
//     id: 1002,
//     ticketCode: "VE-1002",
//     customerName: "Trần Thị B",
//     customerPhone: "0912654321",
//     movieId: 4,
//     movieTitle: "Mai",
//     showDate: "2026-03-16",
//     showTime: "13:30",
//     seats: ["G5"],
//     seatCount: 1,
//     pricePerSeat: 90000,
//     totalAmount: 90000,
//     paymentMethod: 0,
//     paymentStatus: false,
//     createdAt: "2026-03-11T09:15:00Z",
//     note: "",
//     statusDisplay: "Chờ xử lý"
//   },
//   {
//     id: 1003,
//     ticketCode: "VE-1003",
//     customerName: "Lê Văn C",
//     customerPhone: "0985654321",
//     movieId: 2,
//     movieTitle: "Kung Fu Panda 4",
//     showDate: "2026-03-17",
//     showTime: "19:00",
//     seats: ["H10", "H11", "H12"],
//     seatCount: 3,
//     pricePerSeat: 90000,
//     totalAmount: 270000,
//     paymentMethod: 0,
//     paymentStatus: true,
//     createdAt: "2026-03-12T16:45:00Z",
//     note: "Combo bắp nước tặng kèm",
//     statusDisplay: "Đã Thanh Toán"
//   },
//   {
//     id: 1004,
//     ticketCode: "VE-1004",
//     customerName: "Phạm Minh D",
//     customerPhone: "0835654321",
//     movieId: 5,
//     movieTitle: "Exhuma: Quật Mộ Trùng Ma",
//     showDate: "2026-03-14",
//     showTime: "21:45",
//     seats: ["E8"],
//     seatCount: 1,
//     pricePerSeat: 90000,
//     totalAmount: 90000,
//     paymentMethod: 0,
//     paymentStatus: false,
//     createdAt: "2026-03-13T11:20:00Z",
//     note: "Khách hủy do bận đột xuất",
//     statusDisplay: "Đã hủy"
//   },
//   {
//     id: 1005,
//     ticketCode: "VE-1005",
//     customerName: "Hoàng Yến E",
//     customerPhone: "0977654321",
//     movieId: 3,
//     movieTitle: "Godzilla x Kong: Đế Chế Mới",
//     showDate: "2026-03-18",
//     showTime: "09:15",
//     seats: ["D4", "D5"],
//     seatCount: 2,
//     pricePerSeat: 90000,
//     totalAmount: 180000,
//     paymentMethod: 0,
//     paymentStatus: false,
//     createdAt: "2026-03-02T08:50:00Z",
//     note: "Chờ xác nhận thanh toán chuyển khoản",
//     statusDisplay: "Chờ xác nhận"
//   }
// ];
// localStorage.setItem("tickets",JSON.stringify(tickets));
let tickets=JSON.parse(localStorage.getItem("tickets"))||[];
let movies=JSON.parse(localStorage.getItem("movies"))||[];
let user=JSON.parse(localStorage.getItem("user"))||[];

const itemsPerPage = 5;
let currentPage = 1;

function getTotalPages() {
  return Math.ceil(tickets.length / itemsPerPage);
}
function renderTable(){
   const start = (currentPage - 1) * itemsPerPage;  
  const end   = start + itemsPerPage;              
  const data  = tickets.slice(start, end);           

    let str=``;
    for(let i=0;i<data.length;i++){
      switch (data[i].statusDisplay) {
      case "Đã hủy": statusClass = "s-ended";   break;
      case "Đã Thanh Toán": statusClass = "s-playing"; break;
      case "Chờ xác nhận":  statusClass = "s-coming";  break;
      case "Chờ xử lý":  statusClass = "s-coming";  break;
    }
        str+=`  
  
  <tr>
    <td class="code">${data[i].ticketCode}</td>
    <td>
      <div class="film-title">${data[i].customerName}</div>
      <div class="film-sub">${data[i].customerPhone}</div>
    </td>
    <td class="movies">${data[i].movieTitle}</td>
    <td class="screening">${data[i].showTime}<br><span class="date">${data[i].showDate}</span></td>
    <td class="badge">${data[i].seats}</td>
    <td class="total">${data[i].pricePerSeat*data[i].seatCount}đ</td>
    <td><span class="status ${statusClass}">${data[i].statusDisplay}</span></td>
    <td>
      <button class="btn-icon" title="Sửa" onclick="updateTicket(${data[i].id})"><img src="../pic/Container.png"></button>
      <button class="btn-icon btn-del" title="Xóa" onclick="deleteTicket(${data[i].id})"><img src="../pic/Icon (11).png"></button>
    </td>
  </tr>
`
    }
    document.querySelector(".tbody").innerHTML=str;
}
function renderPagination() {
  const totalPages = getTotalPages(); 

  const start = (currentPage - 1) * itemsPerPage + 1;
  const end   = Math.min(currentPage * itemsPerPage, tickets.length);
  document.querySelector(".page-info").innerHTML =
    `Hiển thị <b>${start}–${end}</b> trên <b>${tickets.length}</b> vé`;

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
document.querySelector(".book").addEventListener("click",(e)=>{
  e.preventDefault();
  renderAddTicket();
})
function renderAddTicket(){
document.getElementById("addBookingModal").style.display="flex";
}
function closeBooking(){
  document.getElementById("addBookingModal").style.display="none";
} 
let currentDeleteId = null;
function deleteTicket(id){
  for(let i=0;i<tickets.length;i++){
    if(tickets[i].id===id){
       currentDeleteId = id;
      document.getElementById("cancelConfirmModal").style.display="flex";
      break;
    }
  }
}
function deleteTickets() {
  for (let i = 0; i < tickets.length; i++) {
    if (tickets[i].id == currentDeleteId) { 
      tickets.splice(i, 1);
      break;
    }
  }
  renderTable();
  renderPagination();
  updateDashboardStats();
  document.getElementById("cancelConfirmModal").style.display = "none";
  localStorage.setItem("tickets", JSON.stringify(tickets));
  currentDeleteId = null; 
}
function closeModal(){
  document.getElementById("cancelConfirmModal").style.display="none";
}
function renderFilm() {
  let movies = JSON.parse(localStorage.getItem("movies")) || [];

  let activeMovies = movies.filter(p => p.status == 1);

  let str = `<option value="">Chọn phim đang chiếu...</option>`;
  activeMovies.forEach(movie => {
    str += `<option value="${movie.title}">${movie.title}</option>`;
  });
  const filmSelect = document.getElementById("film");
  if (filmSelect) {
    filmSelect.innerHTML = str;
  }
}
renderFilm();
let paid=tickets.filter(p=>p.paymentStatus==true);
let total=paid.reduce((acc,cur)=>{
  return acc+cur.totalAmount;
},0);
let waiting=tickets.filter(p=>p.statusDisplay=="Chờ xác nhận");
function renderTab(){
  let str1=""
  str1+=`<p>Tổng vé hôm nay</p>
  <h1 id="totalTicket">${paid.length}</h1>
                    <p id="count">+12% so với hôm qua</p>`
  document.querySelector("#money").innerHTML=str1;
  document.getElementById("up").innerHTML=`<p>Doanh thu ngày</p>
                    <h1 id="totalTicket">${formatMoney(total)}tr<span>đ</span></h1>
                    <p id="count">+5% so với mục tiêu</p>`
  document.getElementById("waiting").innerHTML=`<p>Vé chờ xác nhận</p>
                    <h1 id="totalTicket">${waiting.length}</h1>
                    <p id="count">! Cần xử lý ngay</p>`
}
renderTab();
function formatMoney(money){
  return (money / 1_000_000).toFixed(1);
}
const PRICE_PER_SEAT = 90000; 
function calculatePrice() {

  let seatsString = document.getElementById("seatsInput").value;

  let seatsArray = seatsString.split(",")
                              .map(seat => seat.trim())
                              .filter(seat => seat !== "");
  let seatCount = seatsArray.length;
  
  let totalAmount = seatCount * PRICE_PER_SEAT;

  document.getElementById("totalAmount").innerText = totalAmount.toLocaleString('vi-VN') + " đ";

  let summaryRight = document.querySelector(".summary-right");
  if (summaryRight) {
    summaryRight.innerHTML = `
      <span>${seatCount} vé x ${PRICE_PER_SEAT.toLocaleString('vi-VN')} đ</span>
      <span>Đã bao gồm VAT</span>
    `;
  }
}

calculatePrice();

function addTicket() {
  let customerInput = document.getElementById("customerName").value.trim();
  let movieTitle = document.getElementById("film").value;
  
  let showtimeVal = document.getElementById("showtime").value;
  
  let seatsString = document.getElementById("seatsInput").value;
  let paymentMethod = document.getElementById("paymentMethod").value;
  let paymentStatusSelect = document.querySelector("#paymentStatus select").value;

  let seatsArray = seatsString.split(",").map(seat => seat.trim()).filter(seat => seat !== "");
  let seatCount = seatsArray.length;

  if (customerInput === "" || movieTitle === "" || seatCount === 0) {
    alert("Vui lòng nhập tên khách hàng, chọn phim và điền ít nhất 1 ghế!");
    return; 
  }

  let showTime = "Chưa có giờ";
  let showDate = "Hôm nay";

  if (showtimeVal) {
    let dateTimeParts = showtimeVal.split("T"); 
    showDate = dateTimeParts[0]; 
    showTime = dateTimeParts[1]; 
  }

  let maxId = tickets.length > 0 ? Math.max(...tickets.map(t => t.id)) : 1000;
  let newId = maxId + 1;
  let newTicketCode = "VE-" + newId;

  let isPaid = (paymentStatusSelect === "paid");
  let statusDisplay = isPaid ? "Đã Thanh Toán" : "Chờ xử lý";

  let newTicket = {
    id: newId,
    ticketCode: newTicketCode,
    customerName: customerInput,
    customerPhone: "Chưa cập nhật", 
    movieId: Math.floor(Math.random() * 10) + 1, 
    movieTitle: movieTitle,
    showDate: showDate, 
    showTime: showTime,      
    seats: seatsArray,
    seatCount: seatCount,
    pricePerSeat: PRICE_PER_SEAT,
    totalAmount: seatCount * PRICE_PER_SEAT,
    paymentMethod: paymentMethod === "cash" ? 0 : 1, 
    paymentStatus: isPaid,
    createdAt: new Date().toISOString(),
    note: "Khách đặt tại quầy",
    statusDisplay: statusDisplay
  };

  tickets.push(newTicket); 
  localStorage.setItem("tickets", JSON.stringify(tickets));

  currentPage = 1; 
  renderTable();
  renderPagination();
  updateDashboardStats(); 

  closeBooking();
  resetBookingForm();
}

function resetBookingForm() {
  document.getElementById("customerName").value = "";
  document.getElementById("film").selectedIndex = 0;

  document.getElementById("showtime").value = ""; 
  
  document.getElementById("seatsInput").value = "";
  document.getElementById("paymentMethod").selectedIndex = 0;
  document.querySelector("#paymentStatus select").selectedIndex = 0;
  calculatePrice(); 
}

function renderCustomer() {

  let str = `<option value="">-- Chọn khách hàng --</option>`;

  if (user && user.length > 0) {
    for (let i = 0; i < user.length; i++) {

      let customerName = user[i].fullName || "Khách ẩn danh";
      

      str += `<option value="${customerName}">${customerName}</option>`;
    }
  } else {
    str += `<option value="" disabled>Chưa có dữ liệu khách hàng</option>`;
  }

  const customerSelect = document.getElementById("customerName");
  if (customerSelect) {
    customerSelect.innerHTML = str;
  }
}

renderCustomer();
function updateDashboardStats() {
  paid = tickets.filter(p => p.paymentStatus == true);
  total = paid.reduce((acc, cur) => acc + cur.totalAmount, 0);
  waiting = tickets.filter(p => p.statusDisplay == "Chờ xác nhận");
  renderTab();
}
function closeUpdateModal(){
    document.getElementById("updateBookingModal").style.display = "none";
}
function updateTicket(id) {
  let result = tickets.find(p => p.id === id);
  if (!result) return;
  
  isEdit = id;
  document.getElementById("updateBookingModal").style.display = "flex";
  
  document.getElementById("update-ticket-code").innerText = `Mã vé: ${result.ticketCode}`;
  document.getElementById("update-name").value = result.customerName;
  document.getElementById("update-film").value = result.movieTitle;
  if (result.showDate && result.showTime) {
    document.getElementById("update-showtime").value = `${result.showDate}T${result.showTime}`;
  } else {
    document.getElementById("update-showtime").value = result.showTime || ""; 
  }
  document.getElementById("update-seat").value = result.seats.join(", ");
  
  document.getElementById("update-status").value = result.paymentStatus;
  document.getElementById("update-description").value = result.note;
  
  calculateUpdatePrice();
}

function calculateUpdatePrice() {
  let seatsString = document.getElementById("update-seat").value;
  
  let seatsArray = seatsString.split(",")
                              .map(seat => seat.trim())
                              .filter(seat => seat !== "");
  let seatCount = seatsArray.length;
  let totalAmount = seatCount * PRICE_PER_SEAT;
  

  document.getElementById("update-seat-count").innerText = `Tổng số ghế: ${seatCount}`;
  document.getElementById("update-total-amount").innerText = totalAmount.toLocaleString('vi-VN') + " đ";
}


function editTicket() {
  let result = tickets.find(p => p.id === isEdit);
  if (!result) return;

  let seatsString = document.getElementById("update-seat").value;
  let showtimeVal = document.getElementById("update-showtime").value;
  let status = document.getElementById("update-status").value;
  let note = document.getElementById("update-description").value;

  if (seatsString === "" || showtimeVal === "") {
    alert("Vui lòng điền đầy đủ ghế và suất chiếu!");
    return;
  }

  let seatsArray = seatsString.split(",").map(seat => seat.trim()).filter(seat => seat !== "");
  let seatCount = seatsArray.length;
  let totalAmount = seatCount * PRICE_PER_SEAT;

  let dateTimeParts = showtimeVal.split("T");
  result.showDate = dateTimeParts[0];
  result.showTime = dateTimeParts[1];

  result.seats = seatsArray;
  result.seatCount = seatCount;
  result.totalAmount = totalAmount;
  result.paymentStatus = (status === "true");
  result.statusDisplay = result.paymentStatus ? "Đã Thanh Toán" : "Chờ xử lý";
  result.note = note;

  localStorage.setItem("tickets", JSON.stringify(tickets));

  closeUpdateModal();
  renderTable();
  updateDashboardStats(); 
}
document.getElementById("searchFilm").addEventListener("input",(e)=>{
  e.preventDefault();
  searchCustomer();
})
function searchCustomer() {
  let search = document.getElementById("searchFilm").value.toLowerCase().trim();
  
  if (search === "") {
    renderTable();
    renderPagination();
    return;
  }
  let result = tickets.filter(p => 
    p.customerName.toLowerCase().includes(search) || 
    p.ticketCode.toLowerCase().includes(search)
  );

  let str = "";

  for (let data of result) {
    let statusClass = ""; 
    
    switch (data.statusDisplay) {
      case "Đã hủy": 
        statusClass = "s-ended";   
        break;
      case "Đã Thanh Toán": 
        statusClass = "s-playing"; 
        break;
      case "Chờ xác nhận":  
      case "Chờ xử lý":  
        statusClass = "s-coming";  
        break;
    }
    str += `
      <tr>
        <td class="code">${data.ticketCode}</td>
        <td>
          <div class="film-title">${data.customerName}</div>
          <div class="film-sub">${data.customerPhone}</div>
        </td>
        <td class="movies">${data.movieTitle}</td>
        <td class="screening">${data.showTime}<br><span class="date">${data.showDate}</span></td>
        <td class="badge">${data.seats}</td>
        <td class="total">${data.pricePerSeat*data.seatCount}đ</td>
        <td><span class="status ${statusClass}">${data.statusDisplay}</span></td>
        <td>
          <button class="btn-icon" title="Sửa" onclick="updateTicket(${data.id})"><img src="../pic/Container.png"></button>
          <button class="btn-icon btn-del" title="Xóa" onclick="deleteTicket(${data.id})"><img src="../pic/Icon (11).png"></button>
        </td>
      </tr>
    `;
  }
  document.querySelector(".tbody").innerHTML = str;
}