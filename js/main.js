const danhSachGame = [
    // khai báo mảng [] ds dữ liệu game
    {
        ten : "Elden Ring",
        diem: 9.5,
        theLoai : "Nhập vai",
        anhBia : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHYZfhKrjZzOzy7VwwxjhAFwP8iY0-HSugJKnn-x7LVO15cCOkjxDm3uSw&s=10"
    },
    // Một đối tượng ({}) đại diện cho 1 game
    {
        ten : "God of War (2018)",
        diem : 9.4,
        theLoai : "Nhập vai",
        anhBia : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy-MktC8zS_iLO4uStoUSz-KXkG54VzyqTLFutBDPNxw&s=10"
    }, 
    {
        ten : "Phantom Blade Zero",
        diem : 8.8,
        theLoai : "Nhập Vai",
        anhBia : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4kOOPPFR1IFlQ7_-_Lv1sqzXF5RbNCWVHOrjkNCqXAg&s=10"
    },
];

const khungHienThi = document.getElementById("danh-sach-game");
// Trỏ tới khung rỗng id="danh-sach-game" trong file.html để hiển thị danh sách game
const locGame = document.getElementById("input-ten-game");
const anhGame = document.getElementById("input-anh-bia");
const diemGame = document.getElementById("input-diem");
const themGame = document.getElementById("btn-them-game");
// Cầu nối tìm kiếm 5 thẻ HTML có id tương ứng ở file.html và lưu vào các biến JS để điều khiển
function hienThiDanhSach() {
    // định nghĩa 1 hàm , 1 cụm chức năng đóng gói sẵn để gọi dùng nhiều lần.
    khungHienThi.innerHTML = "";
    // xóa sạch nd HTML cũ bên trong khungHienThi trước khi vẽ lại để tránh bị lặp lại các game cũ

    danhSachGame.forEach((game) => {
        //vòng lặp đi qua từng game trong mảng, mỗi lượt lặp, đối tượng game hiện tại dc gắn vào biến tạm game
        const theGame = document.createElement("div");
        // tạo ra 1 thẻ hộp <div> mới tinh trong bộ nhớ để chứa thông tin của 1 game
        theGame.style.border = "1px solid #ccc";
        // 1px (pixel) : Độ dày
        // solid nét liền
        // #c Mã màu dạng Hex (lục phân) khung viền
        theGame.style.padding = "10px";
        // Khoảng đệm  bên trong theGame nếu ko có thì ảnh bìa và chữ tiêu đề sẽ dính sá vào viền 
        theGame.style.marginBottom = "12px";
        // tao khoang cach le Bên ngoài
        theGame.style.width = "320px";
        // Mặc định, thẻ <div> là một thẻ khối (block element), nghĩa là nếu không giới hạn chiều rộng, nó sẽ tự động phình to chiếm 100% chiều ngang màn hình máy tính. Khi đó tấm ảnh bìa game bên trong (có width: 100%) cũng bị phóng to khổng lồ tràn hết màn hình
// viet ma HTML chèn vào bên trong theGame
        theGame.innerHTML = `
        <img src="${game.anhBia}" alt="${game.ten}" style="width: 100%; height: auto; border-radius: 6px;"> 
        <h3>${game.ten}</h3>
        <p>Thể loại : ${game.theLoai} | Điểm : <strong>${game.diem}/10</strong></p> 
        `;

        khungHienThi.appendChild(theGame);
    });
}
themGame.addEventListener("click", () => {
    // Gắn bộ lắng nghe sk
    const tenMoi = locGame.value.trim();
    // lấy chuỗi chữ user nhập (.value) và bỏ dấu cách thừa ở hai đầu (.trim())
    const anhMoi = anhGame.value.trim();
    const diemMoi = parseFloat(diemGame.value);
    // parseFloat đọc chuỗi nằm trong ngoặc và ép kiểu thành số thực thập phân

    if (tenMoi === "" || isNaN(diemMoi)){
        // isNan : Not a Number
        alert("Vui lòng nhập đầy đủ tên game và điểm số!");
        return;
    }
    const linkAnhChuan = anhMoi !== "" ? anhMoi : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxmLd-lKZathn7_IQch_8EtHCMJ7HxOUGaS5L02rc8_A&s=10";
// ? nghĩa là thì lấy 
// : (dấu 2 chấm ) là else 
    danhSachGame.push({
        // thêm đối tượng game mới
        ten: tenMoi,
        diem: diemMoi,
        theLoai: "Mới thêm",
        anhBia: linkAnhChuan
    });

    hienThiDanhSach();
    // gọi lại hàm vẽ giao dienj để hiển thi ngay game mới vừa thêm lên màn hình
    locGame.value = "";
    anhGame.value = "";
    diemGame.value = "";
    // (...value = "";) Xóa trắng chữ trong cả 3 ô nhập liệu đẻ sẵn sàng cho lần nhập tiếp theo.
});

hienThiDanhSach();
// chạy hàm vẽ giao diện ngày lần đầu tiên trang web mở lên để hiển thi sẵn 3 tựa game mẫu kèm ảnh bìa 