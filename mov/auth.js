//JAVASCRIPT đơn giản cho trang đăng ký/đăng nhập
//CODE ngắn gọn,dễ hiểu

//Hàm hiển thị thông báo
function hienThiThongBao(noiDung) {
  let thongBao = document.getElementById("thongbao");
  thongBao.innerHTML = noiDung;
}
//Hàm đăng ký
function dangky() {
  //Lấy dữ liệu từ form đăng ký
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirm-password").value;
  console.log(1);
  
  //Kiểm tra cơ bản
  if (!username || !password || !confirmPassword) {
    hienThiThongBao("Vui lòng điền đầy đủ thông tin.");
    return;
  }
  if (password !== confirmPassword) {
    hienThiThongBao("Mật khẩu không khớp.");
    return;
  }
  //Lấy danh sách người dùng(đơn giản nhất)
  let users = JSON.parse(localStorage.getItem("users") || "[]");

  //Kiểm tra tên đăng nhập đã tồn tại chưa
  let daTonTai = false;
  for (let i = 0; i < users.length; i++) {
    if (users[i].username === username) {
      daTonTai = true;
      break;
    }
  }
  if (daTonTai) {
    hienThiThongBao("Tên đăng nhập đã tồn tại.");
    return;
  }
  //Thêm người dùng mới
  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  hienThiThongBao("Đăng ký thành công!");
}

//Hàm đăng nhập cơ bản
function dangnhap() {
  //Lấy dữ liệu từ form đăng nhập
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (!username || !password) {
    hienThiThongBao("Vui lòng nhập tài khoản và mật khẩu.");
    return;
  }

  //Lấy danh sách người dùng
  let users = JSON.parse(localStorage.getItem("users") || "[]");

  //Tìm người dùng khớp
  let user = users.find(function(u) {
    return u.username === username && u.password === password;
  });

  if (!user) {
    hienThiThongBao("Sai tài khoản hoặc mật khẩu.");
    return;
  }

  //Lưu trạng thái đăng nhập đơn giản
  localStorage.setItem("currentUser", JSON.stringify({ username: user.username }));
  hienThiThongBao("Đăng nhập thành công!");
  //Chuyển đến trang chủ
  window.location.href = "trangchu.html";
}