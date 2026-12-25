$ports = @(5173, 8090, 8081, 8082, 8083, 8761)
$stopped = 0

foreach ($port in $ports) {
    $lines = netstat -ano -p TCP | Select-String ":$port\s+.*LISTENING\s+(\d+)$"
    foreach ($line in $lines) {
        $procId = [int]$line.Matches[0].Groups[1].Value
        if ($procId -gt 0) {
            try {
                Stop-Process -Id $procId -Force -ErrorAction Stop
                Write-Host "Stopped PID $procId on port $port" -ForegroundColor Yellow
                $stopped++
            } catch {
                Write-Host "Could not stop PID $procId on port ${port}: $_" -ForegroundColor Red
            }
        }
    }
}

if ($stopped -eq 0) {
    Write-Host "No running Capstone processes found on ports $($ports -join ', ')." -ForegroundColor Gray
} else {
    Write-Host "Stopped $stopped Capstone process(es)." -ForegroundColor Green
}
