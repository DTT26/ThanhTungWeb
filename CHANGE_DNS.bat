@echo off
echo ========================================
echo    DOI DNS SANG GOOGLE DNS
echo ========================================
echo.
echo Dang doi DNS sang 8.8.8.8 va 8.8.4.4...
echo.

netsh interface ip set dns "Wi-Fi" static 8.8.8.8
if %errorlevel% equ 0 (
    echo [OK] Da doi DNS chinh thanh cong!
) else (
    echo [LOI] Khong the doi DNS. Can quyen Administrator!
)

netsh interface ip add dns "Wi-Fi" 8.8.4.4 index=2
if %errorlevel% equ 0 (
    echo [OK] Da doi DNS phu thanh cong!
) else (
    echo [LOI] Khong the doi DNS phu.
)

echo.
echo Dang xoa DNS cache...
ipconfig /flushdns
if %errorlevel% equ 0 (
    echo [OK] Da xoa DNS cache!
)

echo.
echo ========================================
echo Hoan tat!
echo Ban co the thu truy cap: thanhtung2612.id.vn
echo ========================================
echo.
pause

