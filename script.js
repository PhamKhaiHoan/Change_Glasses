
const duLieuKinh = {
  g1: {
    id: 1,
    price: 30,
    name: "GUCCI G8850U",
    url: "./glassesImage/v1.png",
    desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.",
    colors: ["#FF69B4", "#FF1493", "#FFB6C1"],
  },
  g2: {
    id: 2,
    price: 50,
    name: "GUCCI G8759H",
    url: "./glassesImage/v2.png",
    desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.",
    colors: ["#8B4513", "#A0522D", "#CD853F"],
  },
  g3: {
    id: 3,
    price: 30,
    name: "DIOR D6700HQ",
    url: "./glassesImage/v3.png",
    desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.",
    colors: ["#4169E1", "#0000FF", "#1E90FF"],
  },
  g4: {
    id: 4,
    price: 70,
    name: "DIOR D6005U",
    url: "./glassesImage/v4.png",
    desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.",
    colors: ["#DC143C", "#B22222", "#FF0000"],
  },
  g5: {
    id: 5,
    price: 40,
    name: "PRADA P8750",
    url: "./glassesImage/v5.png",
    desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.",
    colors: ["#FFD700", "#FFA500", "#FF8C00"],
  },
  g6: {
    id: 6,
    price: 60,
    name: "PRADA P9700",
    url: "./glassesImage/v6.png",
    desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.",
    colors: ["#9370DB", "#8A2BE2", "#9932CC"],
  },
  g7: {
    id: 7,
    price: 80,
    name: "FENDI F8750",
    url: "./glassesImage/v7.png",
    desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.",
    colors: ["#20B2AA", "#008B8B", "#48D1CC"],
  },
  g8: {
    id: 8,
    price: 100,
    name: "FENDI F8500",
    url: "./glassesImage/v8.png",
    desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.",
    colors: ["#000000", "#2F2F2F", "#696969"],
  },
  g9: {
    id: 9,
    price: 60,
    name: "FENDI F4300",
    url: "./glassesImage/v9.png",
    desc: "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip.",
    colors: ["#32CD32", "#228B22", "#90EE90"],
  },
};

// Biến toàn cục
let modelHienTai = 1;
let kinhHienTai = "";

// Khởi tạo ứng dụng khi trang web được tải
document.addEventListener("DOMContentLoaded", function () {
  khoiTaoUngDung();
});

function khoiTaoUngDung() {

  // Thêm hiệu ứng loading cho các hình ảnh
  const hinhAnh = document.querySelectorAll("img");
  hinhAnh.forEach((img) => {
    img.addEventListener("load", function () {
      this.style.opacity = "1";
    });
  });
}

// Hàm chọn model
function chonModel(soModel) {
  // Xóa class active từ tất cả model
  document.querySelectorAll(".model-img").forEach((img) => {
    img.classList.remove("active");
  });

  // Thêm class active cho model được chọn
  document.getElementById(`model${soModel}`).classList.add("active");

  // Cập nhật model hiện tại
  modelHienTai = soModel;

  // Nếu đã có kính được chọn, hiển thị kính trên model mới
  if (kinhHienTai) {
    hienThiKinh(soModel, kinhHienTai);
  }

  // Thêm hiệu ứng
  taoHieuUngChon(`model${soModel}`);

}

// Hàm thay đổi kính
function thayDoiKinh(maKinh) {
  // Xóa class selected từ tất cả kính
  document.querySelectorAll(".glasses-item").forEach((item) => {
    item.classList.remove("selected");
  });

  // Thêm class selected cho kính được chọn
  event.currentTarget.classList.add("selected");

  // Cập nhật kính hiện tại
  kinhHienTai = maKinh;

  // Hiển thị kính trên model hiện tại
  hienThiKinh(modelHienTai, maKinh);

  // Hiển thị thông tin kính
  hienThiThongTinKinh(maKinh);

  // Thêm hiệu ứng
  taoHieuUngChonKinh();

}

// Hàm hiển thị kính trên model
function hienThiKinh(soModel, maKinh) {
  const kinhOverlay = document.getElementById(`glasses${soModel}`);

  if (kinhOverlay) {
    // Ẩn kính trước khi thay đổi
    kinhOverlay.style.opacity = "0";

    setTimeout(() => {
      // Sử dụng đường dẫn hình ảnh từ data
      kinhOverlay.src = duLieuKinh[maKinh].url;
      kinhOverlay.classList.add("show");
      kinhOverlay.style.opacity = "1";
    }, 150);
  }
}

// Hàm hiển thị thông tin kính
function hienThiThongTinKinh(maKinh) {
  const thongTin = duLieuKinh[maKinh];
  const panel = document.getElementById("infoPanel");
  const tenKinh = document.getElementById("glassesName");
  const moTaKinh = document.getElementById("glassesDesc");
  const tuyChonMau = document.getElementById("colorOptions");

  if (thongTin) {
    // Cập nhật thông tin với giá cả
    tenKinh.innerHTML = `${thongTin.name} <span style="color: #ff6b6b; font-weight: bold;">$${thongTin.price}</span>`;
    moTaKinh.textContent = thongTin.desc;

    // Tạo tùy chọn màu sắc
    tuyChonMau.innerHTML = "";
    thongTin.colors.forEach((mau, index) => {
      const nutMau = document.createElement("div");
      nutMau.className = "color-option";
      nutMau.style.backgroundColor = mau;
      nutMau.onclick = () => chonMau(nutMau, mau);

      // Mặc định chọn màu đầu tiên
      if (index === 0) {
        nutMau.classList.add("selected");
      }

      tuyChonMau.appendChild(nutMau);
    });

    // Hiển thị panel với hiệu ứng
    panel.classList.add("show");
  }
}

// Hàm chọn màu
function chonMau(nutMau, mau) {
  // Xóa class selected từ tất cả màu
  document.querySelectorAll(".color-option").forEach((option) => {
    option.classList.remove("selected");
  });

  // Thêm class selected cho màu được chọn
  nutMau.classList.add("selected");

  // Tạo hiệu ứng thay đổi màu kính (có thể mở rộng thêm)

  // Hiệu ứng ripple
  taoHieuUngRipple(nutMau);
}

// Hàm tạo hiệu ứng chọn
function taoHieuUngChon(elementId) {
  const element = document.getElementById(elementId);
  element.style.transform = "scale(0.95)";

  setTimeout(() => {
    element.style.transform = "scale(1)";
  }, 150);
}

// Hàm tạo hiệu ứng chọn kính
function taoHieuUngChonKinh() {
  const selectedGlass = document.querySelector(".glasses-item.selected");
  if (selectedGlass) {
    selectedGlass.style.animation = "none";
    selectedGlass.offsetHeight; // Trigger reflow
    selectedGlass.style.animation = "bounce 0.6s ease";
  }
}

// Hàm tạo hiệu ứng ripple
function taoHieuUngRipple(element) {
  const ripple = document.createElement("div");
  ripple.style.position = "absolute";
  ripple.style.borderRadius = "50%";
  ripple.style.background = "rgba(255, 255, 255, 0.6)";
  ripple.style.transform = "scale(0)";
  ripple.style.animation = "ripple 0.6s linear";
  ripple.style.left = "50%";
  ripple.style.top = "50%";
  ripple.style.width = "20px";
  ripple.style.height = "20px";
  ripple.style.marginLeft = "-10px";
  ripple.style.marginTop = "-10px";

  element.style.position = "relative";
  element.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 600);
}

// CSS animations được thêm động
const style = document.createElement("style");
style.textContent = `
    @keyframes bounce {
        0%, 20%, 60%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-10px);
        }
        80% {
            transform: translateY(-5px);
        }
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .glasses-overlay {
        transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
`;
document.head.appendChild(style);

// Hàm xử lý sự kiện bàn phím (tính năng bổ sung)
document.addEventListener("keydown", function (event) {
  // Phím 1-2 để chọn model
  if (event.key === "1") {
    chonModel(1);
  } else if (event.key === "2") {
    chonModel(2);
  }

  // Phím số để chọn kính
  const soKinh = parseInt(event.key);
  if (soKinh >= 1 && soKinh <= 9) {
    const maKinh = `g${soKinh}`;
    if (duLieuKinh[maKinh]) {
      // Tìm và click vào kính tương ứng
      const cacKinh = document.querySelectorAll(".glasses-item");
      if (cacKinh[soKinh - 1]) {
        cacKinh[soKinh - 1].click();
      }
    }
  }
});

// Hàm xử lý responsive (tính năng bổ sung)
function xuLyResponsive() {
  const chieuRongManHinh = window.innerWidth;

  if (chieuRongManHinh < 768) {
    // Mobile: Điều chỉnh kích thước kính
    document.querySelectorAll(".glasses-overlay").forEach((kinh) => {
      kinh.style.width = "120px";
    });
  } else {
    // Desktop: Kích thước bình thường
    document.querySelectorAll(".glasses-overlay").forEach((kinh) => {
      kinh.style.width = "150px";
    });
  }
}

// Lắng nghe sự kiện thay đổi kích thước cửa sổ
window.addEventListener("resize", xuLyResponsive);

// Gọi hàm xử lý responsive khi khởi tạo
xuLyResponsive();

