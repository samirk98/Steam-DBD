$response = Invoke-WebRequest -Uri 'http://localhost:5173/src/index.css' -UseBasicParsing -TimeoutSec 5
$response.Content | Out-File -FilePath 'c:\Users\Samir\Desktop\Steam Dead by Daylight\css_output.txt' -Encoding utf8
Write-Host "Done. Length:" $response.Content.Length
