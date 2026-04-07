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

function register(e) {
    e.preventDefault();
    let fullName = document.getElementById("name").value; 
    let password = document.getElementById("pass").value;
    let repass = document.getElementById("repass").value;
    let email = document.getElementById("email").value;
    let checkbox = document.getElementById("checkbox"); 

    if (fullName.length == 0) {
        showErrorName("Tên không được để trống", "block");
        return;
    }
    showErrorName("", "none");

    if (email == "") {
        showEmailError("Email không được để trống", "block");
        return;
    }
    if (!validateEmail(email)) {
        showEmailError("Email sai định dạng", "block");
        return;
    } else {
        let isExist = users.some(u => u.email === email);
        if (isExist) {
            showEmailError("Email này đã được đăng ký", "block");
            return;
        }
        showEmailError("", "none");
    }

    if (password.length == 0) {
        showPassError("Mật khẩu không được để trống", "block");
        return;
    }
    if (password.length < 8) {
        showPassError("Mật khẩu có độ dài không hợp lệ", "block");
        return;
    }
    if (!validatePassword(password)) {
        showPassError("Mật khẩu phải chứa một ký tự đặc biệt", "block");
        return;
    } else {
        showPassError("", "none");
    }

    if (repass.length == 0) {
        showRepassError("Mật khẩu nhập lại không được để trống", "block");
        return;
    }
    if (repass !== password) {
        showRepassError("Mật khẩu không trùng khớp", "block");
        return;
    }
    showRepassError("", "none");

    if (!checkbox.checked) {
        document.querySelector(".check-error").textContent = "Bạn phải đồng ý với điều khoản";
        return;
    }

    let maxId = users.length > 0 ? Math.max(...users.map(u => u.id)) : 0;
    
    let newUser = {
        id: maxId + 1,
        fullName: fullName,
        email: email,
        password: password,
        role: "user",
        createdAt: new Date().toISOString(),
        isActive: true
    };

    users.push(newUser);
    localStorage.setItem("user", JSON.stringify(users));
    
    alert("Đăng ký thành công!");
    document.location.href = "../html/login.html"; 
}
function showErrorName(errorName,display){
    document.querySelector(".error-name").style.display=display;
    document.querySelector(".error-name").textContent=errorName
}
function showEmailError(errorName,display){
    document.querySelector(".email-error").style.display=display;
     document.querySelector(".email-error").textContent=errorName
}
function showPassError(errorName,display){
    document.querySelector(".pass-error").style.display=display;
     document.querySelector(".pass-error").textContent=errorName
}
function showRepassError(errorName,display){
    document.querySelector(".repass-error").style.display=display;
     document.querySelector(".repass-error").textContent=errorName
}
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function validatePassword(password) {
  const passwordRegex = /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
  return passwordRegex.test(password);
}
function togglePassword(inputId, iconId) {
    let input = document.getElementById(inputId);
    let icon = document.getElementById(iconId);

    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }
}