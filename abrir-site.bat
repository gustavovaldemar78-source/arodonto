@echo off
title AR Odontologia - Visualizar Site
cd /d "%~dp0"

echo ========================================
echo   AR Odontologia - Visualizador Local
echo ========================================
echo.

powershell -NoProfile -Command "$c = New-Object Net.Sockets.TcpClient; try { $c.Connect('127.0.0.1', 4173); $c.Close(); exit 0 } catch { exit 1 }"
if %errorlevel%==0 (
  echo Servidor ja esta ativo! Abrindo http://localhost:4173 ...
  start "" "http://localhost:4173"
  timeout /t 2 >nul
  exit /b 0
)

if not exist "dist\index.html" (
  echo Gerando build de producao...
  call npm run build
  if errorlevel 1 (
    echo.
    echo Erro ao gerar o build. Verifique se o Node.js esta instalado.
    pause
    exit /b 1
  )
)

echo Iniciando servidor em http://localhost:4173 ...
start "" cmd /c "timeout /t 2 >nul & start http://localhost:4173"
echo Mantenha esta janela aberta enquanto estiver visualizando o site.
echo (Pressione Ctrl+C para encerrar.)
echo.
call npx vite preview --port 4173 --host localhost --strictPort
