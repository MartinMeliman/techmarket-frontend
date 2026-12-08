@echo off
chcp 65001 >nul
title TechMarket - Sitio web (React)
cd /d "%~dp0"

echo.
echo  ===========================================================
echo   TechMarket - Sitio web
echo   DSY1104 Desarrollo Fullstack II - Duoc UC
echo  ===========================================================
echo.
echo  IMPORTANTE: el backend debe estar corriendo ANTES que esto.
echo  Si no lo esta, ejecute primero INICIAR-BACKEND.bat en la
echo  carpeta del backend y espere a que diga "Tomcat started".
echo.
echo  Esta ventana debe quedar ABIERTA mientras se usa el sitio.
echo.

echo  [1/3] Comprobando Node.js...
where node >nul 2>nul
if errorlevel 1 (
    echo.
    echo  ^>^> NO se encontro Node.js.
    echo.
    echo     Instale la version 22 desde https://nodejs.org
    echo     y marque "Add to PATH" durante la instalacion.
    echo     Despues cierre esta ventana y vuelva a ejecutar el archivo.
    echo.
    pause
    exit /b 1
)
for /f "delims=" %%v in ('node -v') do echo       Node %%v

echo.
echo  [2/3] Comprobando que el backend responda en el puerto 8082...
powershell -NoProfile -Command "exit (Test-NetConnection -ComputerName localhost -Port 8082 -InformationLevel Quiet) -eq $false" >nul 2>nul
if errorlevel 1 (
    echo.
    echo  ^>^> El backend no responde en localhost:8082
    echo.
    echo     El sitio va a abrir igual, pero el catalogo saldra
    echo     vacio con un aviso de conexion, porque los productos
    echo     los entrega el backend.
    echo.
    echo     Para verlo completo: ejecute INICIAR-BACKEND.bat en la
    echo     carpeta del backend y recargue el navegador.
    echo.
    timeout /t 6 >nul
) else (
    echo       Backend respondiendo.
)

echo.
echo  [3/3] Preparando dependencias...
if not exist "node_modules" (
    echo       Primera vez: instalando. Esto demora unos minutos.
    call npm install
    if errorlevel 1 (
        echo.
        echo  ^>^> Fallo la instalacion de dependencias.
        echo     Revise que haya conexion a internet y reintente.
        echo.
        pause
        exit /b 1
    )
) else (
    echo       Ya estaban instaladas.
)

echo.
echo  -----------------------------------------------------------
echo   Abriendo el sitio en http://localhost:5173
echo  -----------------------------------------------------------
echo.

start "" http://localhost:5173
call npm run dev

echo.
echo  El sitio se detuvo.
echo.
pause
