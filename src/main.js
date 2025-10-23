import './style.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import Map from './components/Map'
import Booking from './components/Booking'
import Footer from './components/Footer'

// Dữ liệu làng nghề
const villagesData = [
  {
    id: 1,
    name: "Làng nghề điêu khắc gỗ Sơn Đồng",
    description: "Nổi tiếng với các sản phẩm đồ thờ, tượng gỗ tinh xảo",
    image: "https://images.unsplash.com/photo-1585975127735-5083d68acf43?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [20.9833, 105.7667],
    category: "Thủ công mỹ nghệ"
  },
  {
    id: 2,
    name: "Làng nghề kim hoàn Định Công",
    description: "Nghề kim hoàn có tuổi đời hơn 1000 năm",
    image: "https://images.unsplash.com/photo-1588444650700-6c7f0c89d36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [20.9833, 105.8167],
    category: "Kim hoàn"
  },
  {
    id: 3,
    name: "Làng nghề tơ tằm Triều Khúc",
    description: "Nghề dệt lụa truyền thống nổi tiếng",
    image: "https://images.unsplash.com/photo-1545338106-2c8c3e5aa63d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [20.9667, 105.8000],
    category: "Dệt may"
  },
  {
    id: 4,
    name: "Làng nghề bánh chưng Tranh Khúc",
    description: "Thủ phủ bánh chưng nổi tiếng Hà Nội",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [20.9500, 105.7833],
    category: "Ẩm thực"
  },
  {
    id: 5,
    name: "Làng bánh cuốn Thanh Trì",
    description: "Bánh cuốn truyền thống nức tiếng Hà Thành",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [20.9667, 105.8333],
    category: "Ẩm thực"
  },
  {
    id: 6,
    name: "Làng gốm Bát Tràng",
    description: "Làng gốm cổ truyền nổi tiếng nhất Việt Nam",
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab994?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [21.0500, 105.9167],
    category: "Gốm sứ"
  },
  {
    id: 7,
    name: "Làng nghề đúc đồng Ngũ Xá",
    description: "Nghề đúc đồng truyền thống lâu đời",
    image: "https://images.unsplash.com/photo-1585336263845-5709c2c7de92?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [21.0333, 105.8500],
    category: "Kim khí"
  },
  {
    id: 8,
    name: "Làng nghề mây tre đan Phú Vinh",
    description: "Sản phẩm mây tre đan tinh xảo, độc đáo",
    image: "https://images.unsplash.com/photo-1590649880765-98d8ce1f3390?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [20.9333, 105.7667],
    category: "Thủ công mỹ nghệ"
  },
  {
    id: 9,
    name: "Làng nghề khảm trai Chuyên Mỹ",
    description: "Nghệ thuật khảm trai tinh xảo bậc nhất",
    image: "https://images.unsplash.com/photo-1586366775917-8fe225b3c85d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [20.7167, 105.9167],
    category: "Thủ công mỹ nghệ"
  },
  {
    id: 10,
    name: "Làng nón Chuông",
    description: "Làng nghề làm nón lá truyền thống",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [20.6833, 105.7333],
    category: "Thủ công mỹ nghệ"
  },
  {
    id: 11,
    name: "Làng quạt Chàng Sơn",
    description: "Nghề làm quạt giấy truyền thống",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [20.9167, 105.6000],
    category: "Thủ công mỹ nghệ"
  },
  {
    id: 12,
    name: "Làng nghề rối nước Đào Thúc",
    description: "Nghệ thuật múa rối nước độc đáo",
    image: "https://images.unsplash.com/photo-1549037173-e3b717902c57?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [20.9500, 105.7667],
    category: "Nghệ thuật biểu diễn"
  },
  {
    id: 13,
    name: "Làng Vòng",
    description: "Làng nghề làm cốm nổi tiếng Hà Nội",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [21.0333, 105.8000],
    category: "Ẩm thực"
  },
  {
    id: 14,
    name: "Làng sơn mài Hạ Thái",
    description: "Nghề sơn mài truyền thống tinh xảo",
    image: "https://images.unsplash.com/photo-1580651315537-2d98a71dbd0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [20.9333, 105.9333],
    category: "Thủ công mỹ nghệ"
  },
  {
    id: 15,
    name: "Làng lụa Vạn Phúc",
    description: "Làng dệt lụa có lịch sử hơn 1000 năm",
    image: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    location: [21.0000, 105.7500],
    category: "Dệt may"
  }
];

// Ứng dụng chính
function App() {
  const appElement = document.createElement('div');
  appElement.className = 'app';
  
  // Thêm các component
  appElement.appendChild(Header());
  appElement.appendChild(Hero());
  appElement.appendChild(Gallery(villagesData));
  appElement.appendChild(Map(villagesData));
  appElement.appendChild(Booking());
  appElement.appendChild(Footer());
  
  return appElement;
}

// Render ứng dụng
document.getElementById('app').appendChild(App());