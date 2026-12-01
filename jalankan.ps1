# =====================================================
# StockPilot - Script Otomatis Jalankan Project
# =====================================================

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "   STOCKPILOT - SISTEM STOK BARANG         " -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# --- Cek Node.js ---
Write-Host ">> Memeriksa Node.js..." -ForegroundColor Yellow
$nodeInstalled = $null
try {
    $nodeVersion = & node --version 2>&1
    if ($LASTEXITCODE -eq 0) {
        $nodeInstalled = $true
        Write-Host "   [OK] Node.js ditemukan: $nodeVersion" -ForegroundColor Green
    }
} catch {
    $nodeInstalled = $false
}

if (-not $nodeInstalled) {
    Write-Host ""
    Write-Host "   [!] Node.js BELUM terinstall." -ForegroundColor Red
    Write-Host ""
    Write-Host "   Mengunduh dan menginstall Node.js LTS secara otomatis..." -ForegroundColor Yellow
    Write-Host "   (Membutuhkan koneksi internet)"
    Write-Host ""

    $nodeUrl = "https://nodejs.org/dist/v20.18.0/node-v20.18.0-x64.msi"
    $nodeInstaller = "$env:TEMP\node-installer.msi"

    try {
        Write-Host "   Mengunduh Node.js..." -ForegroundColor Yellow
        Invoke-WebRequest -Uri $nodeUrl -OutFile $nodeInstaller -UseBasicParsing
        Write-Host "   Menginstall Node.js (perlu akses Admin)..." -ForegroundColor Yellow
        Start-Process msiexec.exe -Wait -ArgumentList "/i `"$nodeInstaller`" /qn"

        # Refresh PATH
        $env:PATH = [System.Environment]::GetEnvironmentVariable("PATH", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("PATH", "User")

        $nodeVersion = & node --version 2>&1
        Write-Host "   [OK] Node.js berhasil diinstall: $nodeVersion" -ForegroundColor Green
    } catch {
        Write-Host ""
        Write-Host "   [GAGAL] Install otomatis gagal." -ForegroundColor Red
        Write-Host "   Silakan install manual di: https://nodejs.org" -ForegroundColor Yellow
        Write-Host "   Pilih versi LTS, lalu jalankan script ini lagi." -ForegroundColor Yellow
        Write-Host ""
        Read-Host "Tekan Enter untuk keluar"
        exit 1
    }
}

# --- Cek npm ---
Write-Host ""
Write-Host ">> Memeriksa npm..." -ForegroundColor Yellow
$npmVersion = & npm --version 2>&1
Write-Host "   [OK] npm versi: $npmVersion" -ForegroundColor Green

# --- Install dependencies ---
Write-Host ""
Write-Host ">> Menginstall dependencies project..." -ForegroundColor Yellow

$projectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $projectDir

if (Test-Path "node_modules") {
    Write-Host "   [SKIP] node_modules sudah ada, melewati install." -ForegroundColor Gray
} else {
    Write-Host "   Menjalankan: npm install" -ForegroundColor Gray
    & npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "   [GAGAL] npm install gagal!" -ForegroundColor Red
        Read-Host "Tekan Enter untuk keluar"
        exit 1
    }
    Write-Host "   [OK] Dependencies berhasil diinstall." -ForegroundColor Green
}

# --- Jalankan dev server ---
Write-Host ""
Write-Host ">> Menjalankan StockPilot..." -ForegroundColor Yellow
Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Buka browser dan akses:" -ForegroundColor White
Write-Host "  http://localhost:5173" -ForegroundColor Green
Write-Host ""
Write-Host "  Login demo:" -ForegroundColor White
Write-Host "  Email   : admin@stockpilot.id" -ForegroundColor Gray
Write-Host "  Password: demo123" -ForegroundColor Gray
Write-Host ""
Write-Host "  Tekan Ctrl+C untuk menghentikan server" -ForegroundColor Yellow
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

& npm run dev
