$Path = "c:\Users\IT\Desktop\APP"
$Port = 8000
$httpListener = New-Object System.Net.HttpListener
$httpListener.Prefixes.Add("http://localhost:$Port/")
$httpListener.Start()

try {
    while ($httpListener.IsListening) {
        $context = $httpListener.GetContext()
        $requestUrl = $context.Request.Url.LocalPath
        if ($requestUrl -eq "/") { $requestUrl = "/index.html" }
        $filePath = Join-Path $Path $requestUrl
        if (Test-Path $filePath -PathType Leaf) {
            $buffer = [System.IO.File]::ReadAllBytes($filePath)
            $context.Response.ContentLength64 = $buffer.Length
            $context.Response.OutputStream.Write($buffer, 0, $buffer.Length)
        } else {
            $context.Response.StatusCode = 404
        }
        $context.Response.Close()
    }
} finally {
    $httpListener.Stop()
}
