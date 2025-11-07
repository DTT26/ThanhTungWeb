# Hướng Dẫn Deploy Game Lên thanhtung2612.id.vn

## Các File Cần Upload

Đảm bảo bạn có các file sau:
- ✅ `index.html`
- ✅ `style.css`
- ✅ `game.js`
- ✅ `assets/` (folder - có thể để trống hoặc thêm ảnh sau)
- ✅ `.htaccess` (tùy chọn, nếu hosting dùng Apache)

## Cách 1: Upload Qua File Manager (Dễ Nhất)

### Bước 1: Đăng nhập vào cPanel/Hosting Control Panel
1. Truy cập: `http://thanhtung2612.id.vn/cpanel` hoặc link cPanel mà nhà cung cấp hosting cung cấp
2. Đăng nhập với username và password

### Bước 2: Mở File Manager
1. Tìm và click vào **File Manager** trong cPanel
2. Chọn thư mục **public_html** hoặc **www** (đây là thư mục gốc của website)

### Bước 3: Upload Files
1. **Xóa các file cũ** (nếu có) trong thư mục public_html
2. Click nút **Upload** ở thanh công cụ
3. Chọn tất cả các file:
   - `index.html`
   - `style.css`
   - `game.js`
   - `.htaccess` (nếu có)
4. Upload folder `assets/` (nếu có file bên trong)

### Bước 4: Kiểm Tra
1. Truy cập: `http://thanhtung2612.id.vn` hoặc `https://thanhtung2612.id.vn`
2. Game sẽ hiển thị ngay!

## Cách 2: Upload Qua FTP (Nhanh Hơn)

### Bước 1: Cài FTP Client
- **FileZilla** (miễn phí): https://filezilla-project.org/
- Hoặc dùng **WinSCP** (Windows)

### Bước 2: Kết Nối FTP
Thông tin FTP thường có trong email từ nhà cung cấp hosting:
- **Host/FTP Server**: `ftp.thanhtung2612.id.vn` hoặc IP address
- **Username**: (từ email hosting)
- **Password**: (từ email hosting)
- **Port**: 21 (hoặc 22 cho SFTP)

### Bước 3: Upload Files
1. Kết nối thành công
2. Bên trái: chọn files từ máy tính
3. Bên phải: vào thư mục `public_html` hoặc `www`
4. Kéo thả hoặc upload các file:
   - `index.html`
   - `style.css`
   - `game.js`
   - `.htaccess`
   - Folder `assets/`

### Bước 4: Kiểm Tra
Truy cập: `http://thanhtung2612.id.vn`

## Cách 3: Upload Qua Git (Nếu Hosting Hỗ Trợ)

Nếu hosting hỗ trợ Git deployment:

```bash
# 1. Tạo repository trên GitHub
git init
git add .
git commit -m "Deploy tower defense game"
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main

# 2. Trong cPanel, tìm "Git Version Control"
# 3. Clone repository vào public_html
```

## Cấu Trúc Thư Mục Trên Hosting

Sau khi upload, cấu trúc nên như sau:

```
public_html/
├── index.html
├── style.css
├── game.js
├── .htaccess
└── assets/
    └── README.md
```

## Kiểm Tra Sau Khi Deploy

### 1. Kiểm Tra File Có Tồn Tại Không
Truy cập trực tiếp:
- `http://thanhtung2612.id.vn/index.html`
- `http://thanhtung2612.id.vn/style.css`
- `http://thanhtung2612.id.vn/game.js`

### 2. Kiểm Tra Console (F12)
- Mở Developer Tools (F12)
- Xem tab Console có lỗi không
- Nếu thấy "Game initialized successfully!" → OK!

### 3. Kiểm Tra Lỗi Thường Gặp

**Lỗi 404 (File Not Found):**
- Kiểm tra file có đúng tên không (phân biệt hoa thường)
- Kiểm tra file có trong đúng thư mục không

**Lỗi CORS hoặc Mixed Content:**
- Đảm bảo dùng HTTPS nếu có SSL
- Kiểm tra `.htaccess` có đúng không

**Game không hiển thị:**
- Kiểm tra Console (F12) xem có lỗi JavaScript không
- Đảm bảo tất cả file đã upload đầy đủ

## Tối Ưu Hóa (Tùy Chọn)

### 1. Bật HTTPS/SSL
- Vào cPanel → SSL/TLS
- Bật SSL certificate (Let's Encrypt miễn phí)

### 2. Cấu Hình Domain
- Đảm bảo domain `thanhtung2612.id.vn` trỏ đúng về hosting
- Kiểm tra DNS records trong cPanel

### 3. Tăng Tốc Độ
- File `.htaccess` đã có sẵn cache và compression
- Có thể thêm CDN sau nếu cần

## Liên Hệ Hỗ Trợ

Nếu gặp vấn đề:
1. Kiểm tra email từ nhà cung cấp hosting
2. Liên hệ support của hosting
3. Kiểm tra documentation của hosting provider

## Lưu Ý Quan Trọng

- ⚠️ **Backup**: Luôn backup files trước khi upload
- ⚠️ **Quyền File**: Đảm bảo file có quyền đọc (644) và folder có quyền (755)
- ⚠️ **Encoding**: Đảm bảo files được lưu với encoding UTF-8
- ⚠️ **Case Sensitive**: Một số hosting phân biệt hoa thường (Linux)

## Sau Khi Deploy Thành Công

Game sẽ có thể truy cập tại:
- `http://thanhtung2612.id.vn`
- `https://thanhtung2612.id.vn` (nếu có SSL)

Chúc bạn deploy thành công! 🎮

