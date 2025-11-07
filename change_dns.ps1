# Script để đổi DNS sang Google DNS
Write-Host "Dang doi DNS sang Google DNS (8.8.8.8, 8.8.4.4)..." -ForegroundColor Yellow

# Đổi DNS chính
netsh interface ip set dns "Wi-Fi" static 8.8.8.8
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Da doi DNS chinh thanh cong!" -ForegroundColor Green
} else {
    Write-Host "✗ Loi khi doi DNS chinh" -ForegroundColor Red
}

# Đổi DNS phụ
netsh interface ip add dns "Wi-Fi" 8.8.4.4 index=2
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Da doi DNS phu thanh cong!" -ForegroundColor Green
} else {
    Write-Host "✗ Loi khi doi DNS phu" -ForegroundColor Red
}

# Xóa DNS cache
Write-Host "`nDang xoa DNS cache..." -ForegroundColor Yellow
ipconfig /flushdns
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Da xoa DNS cache thanh cong!" -ForegroundColor Green
}

Write-Host "`nHoan tat! Ban co the thu truy cap: thanhtung2612.id.vn" -ForegroundColor Cyan
Write-Host "Nhan phim bat ky de dong..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

