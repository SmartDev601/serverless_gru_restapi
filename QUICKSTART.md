# Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js version (need 18+)
node -v

# Check AWS CLI
aws --version

# Check Serverless Framework
serverless --version
```

If any are missing, install them first.

## Step 1: Clone and Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd task-manager

# Run setup script
chmod +x scripts/setup.sh
./scripts/setup.sh
```

## Step 2: Configure AWS

```bash
aws configure
# Enter your AWS credentials
```

## Step 3: Deploy Backend

```bash
# Deploy to dev environment
npm run deploy:dev
```

**Wait for deployment to complete and note the outputs:**
- ServiceEndpoint (API URL)
- UserPoolId
- UserPoolClientId

## Step 4: Configure Frontend

```bash
cd frontend

# Create .env file
cat > .env << EOF
REACT_APP_AWS_REGION=us-east-1
REACT_APP_API_URL=<paste-your-api-url-here>
REACT_APP_USER_POOL_ID=<paste-your-user-pool-id-here>
REACT_APP_USER_POOL_CLIENT_ID=<paste-your-client-id-here>
EOF
```

## Step 5: Start Frontend

```bash
npm start
```

The app will open at `http://localhost:3000`

## Step 6: Test the Application

1. **Sign Up:**
   - Click "Sign Up"
   - Enter email and password
   - Check email for confirmation code
   - Enter code to confirm

2. **Sign In:**
   - Use your email and password

3. **Create Task:**
   - Click "New Task"
   - Fill in details
   - Click "Create"

4. **Test CRUD:**
   - View tasks
   - Edit a task
   - Mark as complete
   - Delete a task
   - Filter by status/priority

## Troubleshooting

**Deployment fails?**
- Check AWS credentials: `aws sts get-caller-identity`
- Verify IAM permissions

**Frontend can't connect?**
- Check `.env` file has correct values
- Verify API Gateway URL is correct
- Check browser console for errors

**Authentication fails?**
- Verify User Pool ID and Client ID in `.env`
- Check Cognito User Pool exists in AWS Console

## Next Steps

- Read [README.md](README.md) for detailed documentation
- Check [ARCHITECTURE.md](ARCHITECTURE.md) for system design
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment

## Need Help?

- Check the main [README.md](README.md)
- Review [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions
- Check AWS CloudWatch logs for errors

