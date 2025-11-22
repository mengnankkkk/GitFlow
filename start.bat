@echo off
chcp 65001 >nul
echo ========================================
echo    GitFlow AI - 启动脚本
echo ========================================
echo.

echo [1/3] 检查后端服务...
curl -s http://localhost:12345/api/git/status?repoPath=E:/github/GitFlow >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ 后端服务已在运行
) else (
    echo [2/3] 启动后端服务...
    start "GitFlow Backend" cmd /c "cd backend && mvn spring-boot:run"
    echo ⏳ 等待后端启动（约10秒）...
    timeout /t 10 /nobreak >nul
)

echo [3/3] 启动前端应用...
cd frontend
start "GitFlow Frontend" cmd /c "npm run dev"

echo.
echo ========================================
echo ✓ 启动完成！
echo.
echo 后端服务: http://localhost:12345
echo 前端应用: http://localhost:5173 (Electron窗口)
echo.
echo 按任意键关闭此窗口...
echo ========================================
pause >nul
