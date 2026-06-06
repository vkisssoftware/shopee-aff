# 🚀 Bắt Đầu Nhanh - Shopee Affiliate Manager

## ⚡ Trong 1 Phút

### 1️⃣ Mở Ứng Dụng
- Nhấp đúp vào file `index.html`
- Hoặc kéo file vào trình duyệt

### 2️⃣ Nhập Affiliate ID
- Tìm Affiliate ID từ Shopee Partner
- Dán vào trường "Affiliate ID"
- Nó sẽ được lưu tự động!

### 3️⃣ Tạo Link Affiliate
```
1. Mở Shopee → Tìm sản phẩm
2. Copy link từ thanh địa chỉ
3. Dán vào ứng dụng
4. Nhấn "Tạo Link Affiliate"
5. Bam! Link mới được tạo 🎉
```

## 📖 Các Bước Chi Tiết

### Step 1: Tìm Affiliate ID
```
Shopee.vn → Seller Center → Affiliate Program
→ Copy Affiliate ID của bạn
```

### Step 2: Mở Ứng Dụng
```
Cách 1: Nhấp đúp index.html
Cách 2: Kéo vào trình duyệt
Cách 3: Copy đường dẫn file vào address bar
```

### Step 3: Nhập Affiliate ID
- Dán ID vào trường "Affiliate ID"
- Lưu ý: Có thể để trống nếu không biết

### Step 4: Tạo Link
```
- Copy link sản phẩm từ Shopee
- Dán vào trường "Link Sản Phẩm Shopee"
- Nhập tên sản phẩm (tùy chọn)
- Nhấn "Tạo Link Affiliate"
```

### Step 5: Sao Chép Link
- Nhấn nút "Sao Chép" trong danh sách
- Link sẽ được copy vào clipboard
- Dán ở bất cứ đâu (Facebook, Blog, etc)

## 💡 Mẹo Hữu Ích

| Mẹo | Cách Làm |
|-----|---------|
| **Lưu Affiliate ID** | Nhập lần đầu, lần sau tự điền |
| **Copy Link Nhanh** | Nhấn nút "Sao Chép" |
| **Theo Dõi Clicks** | Nhấn "Truy Cập" để tăng counter |
| **Backup Dữ Liệu** | Xuất CSV hàng tuần |
| **Xóa Lỗi** | Nhấn "Xóa Tất Cả" để reset |

## ❓ Câu Hỏi Thường Gặp

**Q: Link ở đâu sau khi tạo?**
```
A: Danh sách phía bên phải, có thể scroll xuống
```

**Q: Affiliate ID đó là cái gì?**
```
A: Mã nhận dạng của bạn từ Shopee Affiliate Program
B: Cần tạo tài khoản Shopee Partner trước
```

**Q: Dữ liệu lưu ở đâu?**
```
A: Lưu trong Browser LocalStorage (máy của bạn)
B: Không gửi lên server, hoàn toàn private
```

**Q: Clicks được tính như thế nào?**
```
A: Mỗi lần bạn nhấn "Truy Cập", clicks +1
B: Chỉ tracked local, không có backend
```

**Q: Có thể xóa link không?**
```
A: Có, nhấn nút "Xóa" trên mỗi link
B: Hoặc "Xóa Tất Cả" để reset
```

## 🔗 Link Ví Dụ

**Link Gốc:**
```
https://shopee.vn/ASUS-VivoBook-i.123456.987654321
```

**Link Affiliate:**
```
https://shopee.vn/ASUS-VivoBook-i.123456.987654321?affiliateid=YOUR_ID
```

## 🎯 Use Cases

### Case 1: Blogger
```
1. Tạo link các sản phẩm review
2. Embed vào bài viết blog
3. Mỗi lần ai click → kiếm tiền
```

### Case 2: Social Media
```
1. Tạo link sản phẩm hot
2. Share trên Story/Reels
3. Track clicks → biết hiệu quả
```

### Case 3: E-commerce
```
1. Tạo link sản phẩm bán
2. Share với group chat
3. Nhận hoa hồng Shopee
```

## 🛠️ Debug Mode

Nếu gặp vấn đề, mở Console (F12) và chạy:

```javascript
// Xem dữ liệu lưu
localStorage.getItem('shopee_affiliate_links')

// Xóa tất cả dữ liệu
debugClearStorage()

// Thêm dữ liệu test
debugAddSampleData()
```

## 📊 Thống Kê

Ứng dụng hiển thị 3 metrics:

1. **Tổng Link** - Số link đã tạo
2. **Tổng Click** - Tổng lần click
3. **Trung Bình Click** - Clicks/Links

## 💾 Export Data

Xuất toàn bộ dữ liệu:
```
Nhấn "Xuất Dữ Liệu" → Tải file CSV
→ Mở trong Excel/Sheets
```

File CSV chứa:
- Tên sản phẩm
- Link gốc
- Link Affiliate  
- Affiliate ID
- Số clicks
- Ngày tạo

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Full |
| Firefox | ✅ Full |
| Safari | ✅ Full |
| Edge | ✅ Full |
| IE 11 | ❌ No |

## 📱 Mobile Friendly

✅ **Responsive Design**
- Hoạt động tốt trên phone
- Touch-friendly buttons
- Optimized for small screens

## 🎨 Customization

Muốn chỉnh sửa?

1. **Màu sắc** → Sửa `style.css`
2. **Text** → Sửa `index.html`
3. **Logic** → Sửa `script.js`

## 🚨 Important Notes

⚠️ **Lưu Ý Quan Trọng:**

1. Chỉ link Shopee mới được hỗ trợ
2. Dữ liệu lưu cục bộ, không cloud sync
3. Xóa cookies = mất dữ liệu
4. Không hỗ trợ IE 11
5. Affiliate ID cần từ Shopee Partner

## 📞 Support

Nếu có vấn đề:

1. ✅ Kiểm tra link Shopee có đúng không
2. ✅ Thử refresh trang (Ctrl+R)
3. ✅ Clear cache (Ctrl+Shift+Delete)
4. ✅ Thử trình duyệt khác
5. ✅ Xem console (F12) có lỗi không

## 🎉 Ready to Go!

Bạn đã sẵn sàng tạo link Affiliate!

```
👉 Mở index.html ngay bây giờ
👉 Nhập Affiliate ID
👉 Bắt đầu kiếm tiền! 💰
```

---

**Happy Affiliate! 🚀**

Made with ❤️ for Shopee Affiliates
