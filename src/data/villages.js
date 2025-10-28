// Dữ liệu làng nghề với 4 ảnh mỗi làng
const villagesData = [
  {
    id: 1,
    name: "Làng nghề điêu khắc gỗ Sơn Đồng",
    description: "Nổi tiếng với các sản phẩm đồ thờ, tượng gỗ tinh xảo",
    images: [
      "../assets/images/Village1/image1.png",
      "../assets/images/Village1/image2.png",
      "../assets/images/Village1/image3.png",
      "../assets/images/Village1/image4.png"
    ],
    location: [20.9833, 105.7667],
    category: "Thủ công mỹ nghệ"
  },
  {
    id: 2,
    name: "Làng nghề kim hoàn Định Công",
    description: "Nghề kim hoàn có tuổi đời hơn 1000 năm",
    images: [
      "https://images.unsplash.com/photo-1588444650700-6c7f0c89d36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    ],
    location: [20.9833, 105.8167],
    category: "Kim hoàn"
  },
  // ... thêm các làng nghề khác với thuộc tính images thay vì image
];