# Hướng Dẫn Sửa Lỗi DNS_PROBE_FINISHED_NXDOMAIN

## ❌ Lỗi Bạn Đang Gặp

**DNS_PROBE_FINISHED_NXDOMAIN** = Domain chưa được cấu hình DNS đúng cách

Điều này có nghĩa:
- Domain `thanhtung2612.id.vn` chưa trỏ về hosting
- Hoặc DNS records chưa được thiết lập
- Hoặc domain chưa được kích hoạt

## ✅ Cách Khắc Phục

### Bước 1: Kiểm Tra Domain Đã Được Đăng Ký Chưa

1. Truy cập: https://www.whois.net/
2. Nhập domain: `thanhtung2612.id.vn`
3. Kiểm tra xem domain có tồn tại không

### Bước 2: Cấu Hình DNS Records

Bạn cần cấu hình DNS để domain trỏ về hosting. Có 2 cách:

#### Cách A: Dùng Nameservers của Hosting (Khuyến Nghị)

1. **Lấy Nameservers từ Hosting:**
   - Đăng nhập cPanel/hosting
   - Tìm thông tin Nameservers (thường có dạng):
     ```
     ns1.hosting-provider.com
     ns2.hosting-provider.com
     ```

2. **Cập Nhật Nameservers:**
   - Đăng nhập vào nhà đăng ký domain (nơi bạn mua domain)
   - Vào phần "DNS Management" hoặc "Nameservers"
   - Thay đổi Nameservers thành nameservers của hosting
   - Lưu và đợi 24-48 giờ để DNS propagate

#### Cách B: Dùng A Record (Nếu Biết IP Hosting)

1. **Lấy IP của Hosting:**
   - Trong cPanel, tìm "Server Information"
   - Hoặc hỏi support hosting

2. **Thêm A Record:**
   - Đăng nhập nhà đăng ký domain
   - Vào DNS Management
   - Thêm A Record:
     ```
     Type: A
     Name: @ (hoặc để trống)
     Value: IP_ADDRESS (IP của hosting)
     TTL: 3600
     ```
   - Thêm thêm A Record cho www:
     ```
     Type: A
     Name: www
     Value: IP_ADDRESS
     TTL: 3600
     ```

### Bước 3: Kiểm Tra DNS Đã Hoạt Động

Sau khi cấu hình, đợi 15-30 phút rồi kiểm tra:

1. **Dùng Command Prompt:**
   ```cmd
   ping thanhtung2612.id.vn
   ```
   - Nếu thấy IP trả về → DNS đã hoạt động
   - Nếu "could not find host" → DNS chưa propagate, đợi thêm

2. **Dùng Online Tool:**
   - https://www.whatsmydns.net/
   - Nhập domain và kiểm tra

### Bước 4: Upload Files Lên Hosting

Sau khi DNS đã hoạt động:

1. Đăng nhập cPanel
2. Upload files vào `public_html`
3. Truy cập: `http://thanhtung2612.id.vn`

## 🔍 Các Trường Hợp Khác

### Nếu Domain Chưa Được Đăng Ký

Bạn cần:
1. Đăng ký domain tại nhà cung cấp (VD: P.A Vietnam, Matbao, v.v.)
2. Sau đó mới cấu hình DNS

### Nếu Domain và Hosting Cùng Nhà Cung Cấp

1. Đăng nhập vào tài khoản
2. Tìm "Domain Management"
3. Chọn domain `thanhtung2612.id.vn`
4. Chọn "Point to Hosting" hoặc "Connect Domain"
5. Chọn hosting package của bạn

### Nếu Cần Hỗ Trợ

Liên hệ:
- **Support của nhà đăng ký domain** (nơi bạn mua domain)
- **Support của hosting** (nơi bạn mua hosting)
- Họ sẽ hướng dẫn chi tiết hơn

## ⏱️ Thời Gian Chờ

- DNS thay đổi: **15 phút - 48 giờ**
- Thường là **2-4 giờ** để hoạt động hoàn toàn

## 📝 Checklist

- [ ] Domain đã được đăng ký
- [ ] Đã lấy được Nameservers hoặc IP từ hosting
- [ ] Đã cấu hình DNS records
- [ ] Đã đợi ít nhất 15-30 phút
- [ ] Đã kiểm tra bằng ping hoặc whatsmydns.net
- [ ] DNS đã hoạt động
- [ ] Đã upload files lên hosting
- [ ] Website đã truy cập được

## 🚀 Giải Pháp Tạm Thời

Nếu muốn test game ngay mà chưa cấu hình DNS:

1. **Dùng Subdomain của Hosting:**
   - Nhiều hosting cung cấp subdomain miễn phí
   - VD: `yourname.hosting-provider.com`
   - Upload files và test tại đây

2. **Dùng IP Trực Tiếp:**
   - Truy cập bằng IP: `http://IP_ADDRESS`
   - (Không khuyến nghị cho production)

3. **Dùng GitHub Pages:**
   - Deploy tạm lên GitHub Pages
   - URL: `https://username.github.io/repo-name`

---

**Lưu ý:** DNS propagation có thể mất thời gian. Hãy kiên nhẫn và kiểm tra lại sau vài giờ!

