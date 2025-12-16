#!/bin/bash

# Setup script for initial project setup

set -e

echo "Setting up Task Manager project..."

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
  echo "Error: Node.js 18 or higher is required"
  exit 1
fi

# Install backend dependencies
echo "Installing backend dependencies..."
npm install

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Check AWS CLI
if ! command -v aws &> /dev/null; then
  echo "Warning: AWS CLI not found. Please install it for deployment."
fi

# Check Serverless Framework
if ! command -v serverless &> /dev/null; then
  echo "Installing Serverless Framework globally..."
  npm install -g serverless
fi

echo "Setup complete!"
echo ""
echo "Next steps:"
echo "1. Configure AWS credentials: aws configure"
echo "2. Deploy backend: npm run deploy:dev"
echo "3. Update frontend/.env with deployment outputs"
echo "4. Start frontend: cd frontend && npm start"

