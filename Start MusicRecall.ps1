param([switch]$NoBrowser)
$ErrorActionPreference = 'Stop'
$port = 8765
$url = "http://127.0.0.1:$port/"
$server = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
$types = @{
    'index.html' = 'text/html; charset=utf-8'
    'style.css' = 'text/css; charset=utf-8'
    'app.js' = 'text/javascript; charset=utf-8'
    'cards.js' = 'text/javascript; charset=utf-8'
    'examples.js' = 'text/javascript; charset=utf-8'
    'listening.js' = 'text/javascript; charset=utf-8'
    'accounts.js' = 'text/javascript; charset=utf-8'
    'account-config.js' = 'text/javascript; charset=utf-8'
    'homework.js' = 'text/javascript; charset=utf-8'
}

try {
    $server.Start()
    Write-Host "MusicRecall is ready at $url. Keep this window open while you study."
    if (-not $NoBrowser) { Start-Process $url }
    while ($true) {
        $client = $server.AcceptTcpClient()
        try {
            $client.ReceiveTimeout = 1800
            $stream = $client.GetStream()
            $reader = [IO.StreamReader]::new($stream)
            $request = $reader.ReadLine()
            if ($request -notmatch '^GET (/[^ ]*) HTTP/1\.[01]$') { continue }
            $relative = ($Matches[1] -split '\?', 2)[0].TrimStart('/')
            if ($relative -eq '') { $relative = 'index.html' }
            do { $line = $reader.ReadLine() } while ($line)
            $status = '404 Not Found'
            $type = 'text/plain; charset=utf-8'
            $body = [Text.Encoding]::UTF8.GetBytes('Not found')
            if ($types.ContainsKey($relative) -or $relative -match '^audio/seed-[0-9]+\.wav$') {
                $file = Join-Path $PSScriptRoot $relative
                if (Test-Path -LiteralPath $file -PathType Leaf) {
                    $status = '200 OK'
                    $type = if ($types.ContainsKey($relative)) { $types[$relative] } else { 'audio/wav' }
                    $body = [IO.File]::ReadAllBytes($file)
                }
            }
            $header = "HTTP/1.1 $status`r`nContent-Type: $type`r`nContent-Length: $($body.Length)`r`nConnection: close`r`nReferrer-Policy: strict-origin-when-cross-origin`r`n`r`n"
            $headerBytes = [Text.Encoding]::ASCII.GetBytes($header)
            $stream.Write($headerBytes, 0, $headerBytes.Length)
            $stream.Write($body, 0, $body.Length)
        } catch [IO.IOException] {
            # The browser closed its connection or did not send a request.
        } finally {
            $client.Dispose()
        }
    }
} finally {
    $server.Stop()
}
