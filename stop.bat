@echo off
if not exist server.pid (
    echo The server is not running.
    exit
)
set /p PID=<server.pid
powershell -Command "Stop-Process -Id %PID% -Force"
del server.pid
echo The server has stopped.
exit