// const user = [
//     {
//       "id": 1,
//       "fullName": "Admin Chính",
//       "email": "LQTuan@rikkei.edu.vn",
//       "password": "Admin123456",
//       "role": "admin",
//       "createdAt": "2026-03-03T12:26:21.617Z",
//       "isActive": true
//     },
//     {
//       "id": 2,
//       "fullName": "Nguyễn Văn A",
//       "email": "nguyenvana@example.com",
//       "password": "Matkhau123",
//       "role": "user",
//       "createdAt": "2026-03-01T12:26:21.617Z",
//       "isActive": true
//     },
//     {
//       "id": 3,
//       "fullName": "Trần Thị B",
//       "email": "tranthib@example.com",
//       "password": "12345678",
//       "role": "user",
//       "createdAt": "2026-03-03T12:26:21.617Z",
//       "isActive": false
//     }
//   ]

// localStorage.setItem("user", JSON.stringify(user));
let users=JSON.parse(localStorage.getItem("user"))||[];


function login(e) {
    e.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email == "") {
        showEmailError("Email không được để trống", "block");
        return;
    } else {
        showEmailError("", "none");
    }

    if (password.length == 0) {
        showPassError("Mật khẩu không được để trống", "block");
        return;
    }
    showPassError("", "none");

    let foundUser = users.find(p => p.email === email && p.password === password);

    if (!foundUser) {
         document.querySelector(".wrong-error").textContent = "Email hoặc mật khẩu không chính xác";
         document.querySelector(".wrong-error").style.display = "block";
         return;
    }
    if (foundUser.isActive === false) {
        document.querySelector(".wrong-error").textContent = "Tài khoản của bạn đã bị khóa";
        document.querySelector(".wrong-error").style.display = "block";
        return;
    }
    
    document.querySelector(".wrong-error").style.display = "none";
    if (foundUser.role === "admin") {
        document.location.href = "adminQL.html";
    } else {
        document.location.href = "landingpage.html";
    }
}

function showEmailError(errorName,display){
    document.querySelector(".email-error").style.display=display;
     document.querySelector(".email-error").textContent=errorName
}
function showPassError(errorName,display){
    document.querySelector(".pass-error").style.display=display;
     document.querySelector(".pass-error").textContent=errorName
}

