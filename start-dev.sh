#!/bin/bash

echo "========================================"
echo "   Sistema de Usuarios - Desenvolvimento"
echo "========================================"
echo

echo "Iniciando Backend..."
cd backend && npm start &
BACKEND_PID=$!

echo
echo "Aguardando 3 segundos..."
sleep 3

echo "Iniciando Frontend..."
cd ../frontend && npm run dev &
FRONTEND_PID=$!

echo
echo "========================================"
echo "   Servidores iniciados!"
echo "========================================"
echo
echo "Backend:  http://localhost:3000"
echo "Frontend: http://localhost:3001"
echo
echo "Pressione Ctrl+C para parar os servidores"

# Aguardar interrupção
trap "echo 'Parando servidores...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait
