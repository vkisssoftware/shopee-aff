# 🛍️ Shopee Affiliate Manager

Một ứng dụng web quản lý và tạo link Shopee Affiliate dễ dàng, nhanh chóng và hiệu quả.

## ✨ Chức Năng Chính

### 1. **Tạo Link Affiliate** 
- Dán link sản phẩm Shopee
- Nhập Affiliate ID
- Tự động tạo link Affiliate chứa thông tin nhập dánh
- Affiliate ID được lưu tự động để sử dụng lần sau

### 2. **Quản Lý Link**
- Hiển thị danh sách tất cả link đã tạo
- Xem thông tin chi tiết mỗi link
- Xóa link khỏi danh sách
- Xóa tất cả link một lần

### 3. **Sao Chép Nhanh**
- Nút "Sao Chép" để copy link Affiliate ngay
- Thông báo xác nhận khi sao chép thành công
- Hỗ trợ cả trình duyệt cũ với fallback method

### 4. **Theo Dõi Clicks**
- Đếm số lần click vào mỗi link
- Thống kê tổng clicks
- Tính trung bình clicks trên mỗi link
- Dữ liệu được cập nhật tự động

### 5. **Lưu Trữ Dữ Liệu**
- Sử dụng Browser LocalStorage
- Dữ liệu được lưu tự động
- Không cần tạo tài khoản
- Dữ liệu được giữ cục bộ trên thiết bị

### 6. **Xuất Dữ Liệu**
- Xuất toàn bộ danh sách link dưới dạng CSV
- File CSV có thể mở trong Excel hoặc Google Sheets
- Tên file: `shopee_affiliate_YYYY-MM-DD.csv`

### 7. **Giao Diện Responsive**
- Thiết kế Bootstrap 5
- Hoạt động tốt trên mobile, tablet, desktop
- Giao diện đẹp và hiện đại
- Trải nghiệm người dùng mượt mà

## 🚀 Hướng Dẫn Sử Dụng

### Bước 1: Mở Ứng Dụng
```
Mở file `index.html` trong trình duyệt
```

### Bước 2: Nhập Affiliate ID
1. Cuộn xuống khung "Tạo Link Affiliate"
2. Nhập Affiliate ID của bạn
3. ID này sẽ được lưu tự động

### Bước 3: Tạo Link Affiliate
1. Mở Shopee và tìm sản phẩm bạn muốn bán
2. Sao chép link sản phẩm từ thanh địa chỉ
3. Dán vào trường "Link Sản Phẩm Shopee"
4. Nhập tên sản phẩm (tùy chọn)
5. Nhấn "Tạo Link Affiliate"

### Bước 4: Sử Dụng Link
1. Link mới sẽ hiển thị trong danh sách
2. Nhấn "Sao Chép" để copy link
3. Dán link vào các bài viết, story, group,...
4. Mỗi lần ai đó click link, số lần click sẽ tăng

### Bước 5: Theo Dõi Hiệu Suất
- Xem số lần click cho mỗi link
- Xem tổng clicks và trung bình clicks
- Xuất dữ liệu nếu cần

## 📊 Cách Tính Affiliate Link

Link Affiliate được tạo bằng cách thêm tham số `affiliateid` vào link gốc:

```
Link gốc:
https://shopee.vn/Sản-Phẩm-i.123456789.987654321

Link Affiliate:
https://shopee.vn/Sản-Phẩm-i.123456789.987654321?affiliateid=YOUR_AFFILIATE_ID
```

## 💾 Lưu Trữ Dữ Liệu

Ứng dụng sử dụng **Browser's LocalStorage** để lưu dữ liệu:

### Dữ liệu được lưu:
- **Danh sách link Affiliate** (tối đa ~5MB tùy trình duyệt)
- **Affiliate ID** (để tự động điền lần sau)
- **Số clicks** cho mỗi link
- **Thời gian tạo** mỗi link

### Xóa Dữ Liệu:
1. Nhấn nút "Xóa Tất Cả"
2. Hoặc xóa thủ công qua DevTools:
   - Mở F12 → Application → LocalStorage
   - Tìm key `shopee_affiliate_links`
   - Xóa để reset dữ liệu

### Sao Lưu Dữ Liệu:
- Nhấn nút "Xuất Dữ Liệu"
- File CSV sẽ được tải xuống
- Lưu file này ở một nơi an toàn

## 🔧 Công Nghệ Sử Dụng

- **HTML5** - Cấu trúc trang
- **CSS3** - Styling và responsive design
- **JavaScript (Vanilla)** - Logic và interactivity
- **Bootstrap 5** - Framework CSS
- **Bootstrap Icons** - Biểu tượng
- **LocalStorage API** - Lưu trữ dữ liệu

## 📱 Tính Năng Responsive

### Desktop (> 992px)
- Sidebar form ở trái, danh sách ở phải
- Form sticky khi scroll
- Bố cục 2 cột

### Tablet (768px - 992px)
- Sidebar trở thành normal position
- Bố cục chuyển sang 1 cột
- Giao diện vẫn dễ sử dụng

### Mobile (< 768px)
- Tất cả các yếu tố xếp chồng
- Nút hành động xếp dọc
- Tối ưu cho cảm ứng
- Text size thích hợp

## 🎨 Giao Diện

### Màu sắc chính
- **Đỏ Shopee** (#ee4d2d) - Nút chính, navbar
- **Xanh lá** (#198754) - Nút Sao Chép
- **Xanh da trời** (#0dcaf0) - Nút Truy Cập
- **Đỏ tối** (#dc3545) - Nút Xóa

### Thành phần giao diện
- **Navbar** - Tiêu đề và branding
- **Sidebar** - Form nhập liệu
- **Statistics Cards** - Thống kê
- **Link Items** - Chi tiết mỗi link
- **Toast Notification** - Thông báo

## 🐛 Debugging

### Console Commands

Kiểm tra dữ liệu được lưu:
```javascript
localStorage.getItem('shopee_affiliate_links')
```

Xóa tất cả dữ liệu:
```javascript
debugClearStorage()
```

Thêm dữ liệu mẫu để test:
```javascript
debugAddSampleData()
```

## ⚠️ Lưu Ý Quan Trọng

1. **Link Gốc Có Điều Kiện**
   - Chỉ link Shopee mới được hỗ trợ
   - Link phải có ID sản phẩm
   - Không hỗ trợ link từ các nền tảng khác

2. **Dữ Liệu LocalStorage**
   - Mỗi trình duyệt/thiết bị lưu riêng
   - Xóa cache/cookies sẽ xóa dữ liệu
   - Không có đám mây sync

3. **Affiliate ID**
   - Lấy từ chương trình Shopee Affiliate
   - Lưu ý bảo mật, không chia sẻ công khai
   - Mỗi người bán có 1 ID riêng

4. **Clicks Tracking**
   - Chỉ tracked local, không gửi lên server
   - Chỉ tính click từ nút "Truy Cập" trong app
   - Clicks ngoài app không được tính

## 📝 File Structure

```
shopee-affiliate-manager/
├── index.html        # Trang chính
├── style.css         # Styling
├── script.js         # JavaScript logic
└── README.md         # Tài liệu này
```

## 🎯 Ý Tưởng Mở Rộng

Các tính năng có thể thêm trong tương lai:

- [ ] Backend server để sync data
- [ ] Đăng nhập/tài khoản người dùng
- [ ] Nhiều Affiliate ID khác nhau
- [ ] Chia sẻ link qua QR code
- [ ] Analytics dashboard advanced
- [ ] API tracking clicks từ ngoài
- [ ] Tích hợp với các platform khác
- [ ] Dark mode theme

## 💡 Mẹo & Trick

### Tạo Link Nhanh
- Copy affiliate ID vào trường khi lần đầu
- Nó sẽ được lưu tự động
- Lần sau chỉ cần paste link sản phẩm

### Tổ Chức Danh Sách
- Đặt tên chi tiết cho sản phẩm
- Nhóm link theo category (quần áo, điện tử, ...)
- Xuất CSV để phân tích trên Excel

### Chia Sẻ Link
- Copy từ nút "Sao Chép"
- Dán vào bài viết blog, Facebook, Instagram
- Để lại note hoặc description
- Track clicks để đo hiệu quả

## 👨‍💻 Phát Triển Thêm

Muốn chỉnh sửa mã nguồn?

1. Mở file `script.js` để thay đổi logic
2. Mở file `style.css` để thay đổi giao diện
3. Mở file `index.html` để thay đổi cấu trúc

Tất cả đều là code sạch, dễ hiểu, có comment chi tiết.

## 📄 License

Ứng dụng này tự do sử dụng cho mục đích cá nhân.

## 🤝 Hỗ Trợ

Nếu gặp vấn đề:

1. Kiểm tra link Shopee có hợp lệ không
2. Thử xóa dữ liệu cũ (`debugClearStorage()`)
3. Reload lại trang (Ctrl + R)
4. Thử trình duyệt khác

---

**Chúc bạn thành công với Shopee Affiliate! 🎉**

Tạo ngày: 2024
Phiên bản: 1.0
