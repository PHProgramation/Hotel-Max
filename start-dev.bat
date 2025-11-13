@echo off
echo ========================================
echo    Sistema de Usuarios - Desenvolvimento
echo ========================================
echo.

echo Iniciando Backend...
start "Backend" cmd /k "cd backend && npm start"

echo.
echo Aguardando 3 segundos...
timeout /t 3 /nobreak > nul

echo Iniciando Frontend...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo    Servidores iniciados!
echo ========================================
echo.
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:3001
echo.
echo Pressione qualquer tecla para fechar...
pause > nul
