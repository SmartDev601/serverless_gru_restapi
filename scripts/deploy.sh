#!/bin/bash

# Deployment script for Serverless Framework API

set -e

STAGE=${1:-dev}
REGION=${2:-us-east-1}

echo "Deploying to $STAGE stage in $REGION region..."

# Install dependencies
echo "Installing dependencies..."
npm install

# Deploy using Serverless Framework
echo "Deploying serverless application..."
serverless deploy --stage $STAGE --region $REGION

echo "Deployment completed successfully!"

# Get and display outputs
echo ""
echo "Retrieving stack outputs..."
serverless info --stage $STAGE --region $REGION

