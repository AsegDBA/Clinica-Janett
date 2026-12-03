@echo off
chcp 65001 >nul
title Clinica Dra. Janet (Smilux) - Servidor Local y Bot 3D
cd /d "%~dp0"

echo ============================================================
echo   CLINICA DRA. JANET (SMILUX) - INICIADOR DEL PROYECTO
echo ============================================================
echo.

rem 1. Verificar Node.js / npm
where npm >nul 2>&1
if errorlevel 1 (
  echo [ERROR] No se encontro Node.js / npm en el sistema.
  echo Instalelo desde https://nodejs.org/ y vuelva a intentar.
  pause
  exit /b 1
)

rem 2. Instalar dependencias de npm si no existe node_modules
if not exist "%~dp0node_modules" (
  echo [1/4] Instalando dependencias de npm...
  call npm install
) else (
  echo [1/4] Dependencias de npm listas.
)

rem 3. Detectar Python y preparar motor de voz IA (Microsoft edge-tts y Piper local)
set "PY=python"
python --version >nul 2>&1
if errorlevel 1 (
  py --version >nul 2>&1
  if errorlevel 1 (
    set "PY="
  ) else (
    set "PY=py"
  )
)

if defined PY (
  set "PYTHON_BIN=%PY%"
  echo [2/4] Verificando motor de voz IA en Python ^(%PY%^)...
  %PY% -c "import edge_tts" >nul 2>&1
  if errorlevel 1 (
    echo       Instalando edge-tts ^(voz neuronal Microsoft Dalia es-MX^)...
    %PY% -m pip install edge-tts >nul 2>&1
  )
  %PY% -c "import piper" >nul 2>&1
  if errorlevel 1 (
    echo       Instalando piper-tts ^(voz local offline de respaldo^)...
    %PY% -m pip install piper-tts >nul 2>&1
  )
  echo       Motor de voz IA activo ^(es-MX-DaliaNeural + Piper local^).
) else (
  echo [2/4] Aviso: Python no detectado. El bot usara la voz integrada del navegador.
)

rem 4. Verificar recursos 3D del Bot en public\avatars
echo [3/4] Verificando modelos 3D y scripts del Asistente Flotante...
if exist "%~dp0Bot\avatars" (
  if not exist "%~dp0public\avatars\asistente.glb" (
    if not exist "%~dp0public\avatars" mkdir "%~dp0public\avatars"
    xcopy /E /I /Y "%~dp0Bot\avatars\*" "%~dp0public\avatars\" >nul
  )
)
echo       Avatar 3D ^(asistente.glb^) y scripts listos.

rem 5. Iniciar servidor de desarrollo Vite (Frontend + Middleware /api/tts)
echo [4/4] Iniciando servidor de desarrollo ^(Vite + Bot 3D + TTS^)...
echo ============================================================
echo.

call npm run dev -- --open
if errorlevel 1 (
  echo.
  echo El servidor se detuvo con error.
  pause
)
