#!/bin/bash

# Script to get stack outputs after deployment

STAGE=${1:-dev}
REGION=${2:-us-east-1}

echo "Retrieving outputs for $STAGE stage..."

serverless info --stage $STAGE --region $REGION --verbose

echo ""
echo "To get specific outputs, use:"
echo "aws cloudformation describe-stacks --stack-name task-manager-api-$STAGE --region $REGION --query 'Stacks[0].Outputs'"

