@echo off
start "Node Server" cmd /k "node ./run.js"
start "Ngrok Tunnel" cmd /k "ngrok http 3000"