# Start the optional local inference server and the web app from this checkout.
$ErrorActionPreference = 'Stop'
function Test-LocalServiceReady([string] $Url) {
    try {
        $response = Invoke-WebRequest -UseBasicParsing -Uri $Url -TimeoutSec 2 -MaximumRedirection 0
        return $response.StatusCode -eq 200
    } catch {
        return $false
    }
}

function Wait-LocalServiceReady([string] $Url, [System.Diagnostics.Process] $Service) {
    $until = [DateTime]::UtcNow.AddSeconds(45)
    do {
        if ($Service.HasExited) { throw "Service exited before it was ready at $Url" }
        if (Test-LocalServiceReady $Url) { return }
        Start-Sleep -Milliseconds 500
    } while ([DateTime]::UtcNow -lt $until)
    throw "Timeout waiting for $Url"
}

$modelPath = 'storage/models/qwen2.5-1.5b-instruct-q4_k_m.gguf'
$runtimePath = Join-Path $PSScriptRoot 'storage/llama-cpu/llama-server.exe'
$pythonPath = Join-Path $PSScriptRoot '.conda/python.exe'
if (-not (Test-Path -LiteralPath $pythonPath)) { throw 'Install project dependencies under .conda first.' }

if (-not $env:FULLTEXT_BASE_URL -and -not (Test-LocalServiceReady 'http://127.0.0.1:18082/health')) {
    if (-not (Test-Path -LiteralPath $runtimePath) -or -not (Test-Path -LiteralPath (Join-Path $PSScriptRoot $modelPath))) {
        throw 'Local AI runtime or model missing. See README.md for local AI setup.'
    }
    $modelArgs = @('--model', $modelPath, '--alias', 'qwen-local', '--ctx-size', '8192',
        '--threads', '5', '--parallel', '1', '--host', '127.0.0.1', '--port', '18082',
        '--offline', '--no-webui', '--log-disable')
    $modelProcess = Start-Process -FilePath $runtimePath -ArgumentList $modelArgs -WorkingDirectory $PSScriptRoot -WindowStyle Hidden -PassThru
    Wait-LocalServiceReady 'http://127.0.0.1:18082/health' $modelProcess
    Write-Output "Local AI started (PID $($modelProcess.Id))"
}
if (-not (Test-LocalServiceReady 'http://127.0.0.1:8000/health/live')) {
    $apiArgs = @('-m', 'uvicorn', 'backend.app.main:app', '--host', '127.0.0.1', '--port', '8000')
    $apiProcess = Start-Process -FilePath $pythonPath -ArgumentList $apiArgs -WorkingDirectory $PSScriptRoot -WindowStyle Hidden -PassThru
    Wait-LocalServiceReady 'http://127.0.0.1:8000/health/live' $apiProcess
    Write-Output "Video app started (PID $($apiProcess.Id))"
}
Write-Output 'http://127.0.0.1:8000/#/tools/semantic-video'
