$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$logDir = Join-Path $root 'logs'
if (-not (Test-Path $logDir)) { New-Item -ItemType Directory -Path $logDir | Out-Null }

function Test-PortHost {
    param([string]$HostName, [int]$Port, [int]$TimeoutMs = 600)
    $client = New-Object System.Net.Sockets.TcpClient
    try {
        $iar = $client.BeginConnect($HostName, $Port, $null, $null)
        if (-not $iar.AsyncWaitHandle.WaitOne($TimeoutMs, $false)) { return $false }
        $client.EndConnect($iar) | Out-Null
        return $true
    } catch {
        return $false
    } finally {
        $client.Dispose()
    }
}

function Test-TcpPort {
    param([int]$Port)
    return (Test-PortHost -HostName '127.0.0.1' -Port $Port) -or (Test-PortHost -HostName '::1' -Port $Port)
}

Write-Host "Checking prerequisites..." -ForegroundColor Cyan

if (-not (Test-TcpPort -Port 3306)) {
    Write-Host "ERROR: MySQL is not listening on port 3306." -ForegroundColor Red
    Write-Host "Fix: Press Win+R, type services.msc, start MySQL80/MySQL91, and run database scripts 01..05 in MySQL Workbench." -ForegroundColor Yellow
    exit 1
}
Write-Host "  [OK] MySQL is listening on port 3306." -ForegroundColor Green

if (Test-TcpPort -Port 9092) {
    Write-Host "  [OK] Kafka is already listening on port 9092." -ForegroundColor Green
} else {
    Write-Host "Starting Zookeeper & Kafka via Docker Compose..." -ForegroundColor Cyan
    docker info *> $null
    if ($LASTEXITCODE -eq 0) {
        Push-Location $root
        docker compose up -d zookeeper kafka
        Pop-Location
    } else {
        Write-Host "  [WARN] Docker Desktop is not running; Kafka (9092) skipped. Services still run without Kafka events." -ForegroundColor Yellow
    }
}

function Start-ServiceWindow {
    param([string]$Title, [string]$WorkDir, [string]$Command, [string]$LogName)
    $logPath = Join-Path $logDir "$LogName.log"
    if (Test-Path $logPath) { Remove-Item $logPath -Force -ErrorAction SilentlyContinue }
    $fullCmd = "`$Host.UI.RawUI.WindowTitle = '$Title'; Set-Location '$WorkDir'; $Command 2>&1 | Tee-Object -FilePath '$logPath'"
    Start-Process powershell -ArgumentList '-NoExit', '-Command', $fullCmd | Out-Null
    Write-Host "  Started window: $Title" -ForegroundColor Gray
}

if (-not (Test-TcpPort -Port 8761)) {
    Start-ServiceWindow -Title 'Capstone - Eureka Server (8761)' -WorkDir (Join-Path $root 'eureka-server') -Command '.\mvnw.cmd -o spring-boot:run' -LogName 'eureka-server'
    Write-Host "Waiting for Eureka Server (port 8761)..." -ForegroundColor Cyan
    $ready = $false
    for ($i = 0; $i -lt 45; $i++) {
        if (Test-TcpPort -Port 8761) { $ready = $true; break }
        Start-Sleep -Seconds 2
    }
    if (-not $ready) {
        Write-Host "WARN: Eureka did not open port 8761 within 90s; check logs\eureka-server.log." -ForegroundColor Yellow
    } else {
        Write-Host "  [OK] Eureka Server is up on port 8761." -ForegroundColor Green
    }
} else {
    Write-Host "  [OK] Eureka Server is already running on port 8761." -ForegroundColor Green
}

if (-not (Test-TcpPort -Port 8081)) {
    Start-ServiceWindow -Title 'Capstone - Student Service (8081)' -WorkDir (Join-Path $root 'student-service') -Command '.\mvnw.cmd -o spring-boot:run' -LogName 'student-service'
}
if (-not (Test-TcpPort -Port 8082)) {
    Start-ServiceWindow -Title 'Capstone - Course Service (8082)' -WorkDir (Join-Path $root 'course-service') -Command '.\mvnw.cmd -o spring-boot:run' -LogName 'course-service'
}
if (-not (Test-TcpPort -Port 8083)) {
    Start-ServiceWindow -Title 'Capstone - Marks Service (8083)' -WorkDir (Join-Path $root 'marks-service') -Command '.\mvnw.cmd -o spring-boot:run' -LogName 'marks-service'
}
if (-not (Test-TcpPort -Port 8090)) {
    Start-ServiceWindow -Title 'Capstone - API Gateway (8090)' -WorkDir (Join-Path $root 'api-gateway') -Command '.\mvnw.cmd -o spring-boot:run' -LogName 'api-gateway'
}
if (-not (Test-TcpPort -Port 5173)) {
    $envFile = Join-Path $root 'frontend\.env'
    $envExample = Join-Path $root 'frontend\.env.example'
    if (-not (Test-Path $envFile) -and (Test-Path $envExample)) {
        Copy-Item $envExample $envFile
    }
    Start-ServiceWindow -Title 'Capstone - React Frontend (5173)' -WorkDir (Join-Path $root 'frontend') -Command 'npm run dev -- --host 127.0.0.1' -LogName 'frontend'
}

Write-Host ""
Write-Host "Waiting for backend services & frontend ports to come online..." -ForegroundColor Cyan

$targets = @(
    @{ Name = 'Student Service'; Port = 8081; Log = 'student-service.log' },
    @{ Name = 'Course Service';  Port = 8082; Log = 'course-service.log' },
    @{ Name = 'Marks Service';   Port = 8083; Log = 'marks-service.log' },
    @{ Name = 'API Gateway';     Port = 8090; Log = 'api-gateway.log' },
    @{ Name = 'React Frontend';  Port = 5173; Log = 'frontend.log' }
)

$pending = New-Object System.Collections.ArrayList
foreach ($t in $targets) { [void]$pending.Add($t) }
$deadline = (Get-Date).AddSeconds(120)

while ($pending.Count -gt 0 -and (Get-Date) -lt $deadline) {
    for ($i = $pending.Count - 1; $i -ge 0; $i--) {
        $svc = $pending[$i]
        if (Test-TcpPort -Port $svc.Port) {
            Write-Host "  [OK] $($svc.Name) listening on :$($svc.Port)" -ForegroundColor Green
            $pending.RemoveAt($i)
        }
    }
    if ($pending.Count -gt 0) { Start-Sleep -Seconds 2 }
}

if ($pending.Count -gt 0) {
    foreach ($svc in $pending) {
        Write-Host "  [NOT UP] $($svc.Name) (:$($svc.Port)) did not start!" -ForegroundColor Red
        $logFile = Join-Path $logDir $svc.Log
        if (Test-Path $logFile) {
            Write-Host "  --- Last lines of logs\$($svc.Log) ---" -ForegroundColor Yellow
            Get-Content $logFile -Tail 15 | ForEach-Object { Write-Host "    $_" }
        }
    }
} else {
    Write-Host "Waiting 8s for Eureka registration sync..." -ForegroundColor Cyan
    Start-Sleep -Seconds 8
    Write-Host ""
    Write-Host "All Capstone services are UP! Open http://localhost:5173/login (or check http://localhost:8761)." -ForegroundColor Green
}

Write-Host "Run .\stop-all.ps1 whenever you want to stop all Capstone ports." -ForegroundColor Gray
