#!/bin/bash

# UIF Online Frontend - Quick Start Script

set -e

echo "=========================================="
echo "UIF Online Frontend - Quick Start"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}Error: Node.js is not installed${NC}"
    echo "Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

# Check Node version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}Error: Node.js version 18 or higher is required${NC}"
    echo "Current version: $(node -v)"
    exit 1
fi

echo -e "${GREEN}✓ Node.js $(node -v) detected${NC}"
echo -e "${GREEN}✓ npm $(npm -v) detected${NC}"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing dependencies...${NC}"
    npm install
    echo -e "${GREEN}✓ Dependencies installed${NC}"
    echo ""
else
    echo -e "${GREEN}✓ Dependencies already installed${NC}"
    echo ""
fi

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo -e "${YELLOW}Creating .env.local from template...${NC}"
    cp .env.example .env.local
    echo -e "${GREEN}✓ .env.local created${NC}"
    echo -e "${YELLOW}Note: Update .env.local with your configuration${NC}"
    echo ""
fi

# Check if backend is running
echo "Checking backend connection..."
if curl -s http://localhost:8055/uif-online/actuator/health > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Backend is running at http://localhost:8055${NC}"
else
    echo -e "${YELLOW}⚠ Warning: Backend is not responding at http://localhost:8055${NC}"
    echo "  Make sure the Spring Boot backend is running"
fi
echo ""

# Check if Keycloak is running
echo "Checking Keycloak connection..."
if curl -s http://localhost:8180/ > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Keycloak is running at http://localhost:8180${NC}"
else
    echo -e "${YELLOW}⚠ Warning: Keycloak is not responding at http://localhost:8180${NC}"
    echo "  Make sure Keycloak is running for authentication"
fi
echo ""

# Start the development server
echo "=========================================="
echo "Starting development server..."
echo "=========================================="
echo ""
echo -e "${GREEN}Application will be available at:${NC}"
echo "  http://localhost:3000"
echo ""
echo -e "${GREEN}Login page:${NC}"
echo "  http://localhost:3000/auth/login"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
