$ports = @(5173, 8090, 8081, 8082, 8083, 8761)
$stoppedIds = @{}

$netstatLines = netstat -ano
foreach ($port in $ports) {
    $portHits = $netstatLines | Select-String "[:\]]$port\s+.*LISTENING\s+(\d+)$"
    foreach ($line in $portHits) {
        $procId = [int]$line.Matches[0].Groups[1].Value
        if ($procId -gt 0 -and -not $stoppedIds.ContainsKey($procId)) {
            try {
                Stop-Process -Id $procId -Force -ErrorAction Stop
                $stoppedIds[$procId] = $true
                Write-Host "Stopped PID $procId on port $port" -ForegroundColor Yellow
            } catch {
                Write-Host "Could not stop PID $procId on port ${port}: $_" -ForegroundColor Red
            }
        }
    }
}

if ($stoppedIds.Count -eq 0) {
    Write-Host "No running Capstone processes found on ports $($ports -join ', ')." -ForegroundColor Gray
} else {
    Write-Host "Stopped $($stoppedIds.Count) Capstone process(es)." -ForegroundColor Green
}
