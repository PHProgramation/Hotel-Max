#!/bin/bash

echo "Iniciando API de Usuarios..."
echo ""
echo "Verificando dependencias..."
npm install
echo ""
echo "Iniciando servidor..."
echo "Servidor rodando em: http://localhost:3000"
echo "Health Check: http://localhost:3000/health"
echo ""
node app.js
