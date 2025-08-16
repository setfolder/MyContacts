@echo off
:: Launch a new server and save its PID
powershell -Command "$p = Start-Process 'node' -ArgumentList 'server.js' -PassThru -WindowStyle Hidden; $p.Id | Out-File -Encoding ASCII server.pid"
:: Give time to open the browser
:: timeout /t 1 >nul
:: Open the browser
start http://localhost:3000
exit