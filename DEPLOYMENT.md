# Deployment Guide

## Prerequisites

Before deploying, ensure you have:

1. **AWS Account** with appropriate permissions
2. **AWS CLI** installed and configured
3. **Node.js 18.x** or higher
4. **Serverless Framework CLI** installed globally:
   ```bash
   npm install -g serverless
   ```

## Initial Setup

### 1. Configure AWS Credentials

```bash
aws configure
```

Enter your:
- AWS Access Key ID
- AWS Secret Access Key
- Default region (e.g., `us-east-1`)
- Default output format (e.g., `json`)

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Deploy Backend

#### Deploy to Development

```bash
npm run deploy:dev
```

Or using Serverless CLI:
```bash
serverless deploy --stage dev
```

#### Deploy to Production

```bash
npm run deploy:prod
```

Or using Serverless CLI:
```bash
serverless deploy --stage prod
```

### 4. Get Deployment Outputs

After deployment, retrieve the stack outputs:

```bash
serverless info --stage dev
```

Or use the script:
```bash
./scripts/get-outputs.sh dev
```

**Important outputs to note:**
- `ServiceEndpoint` - API Gateway URL
- `UserPoolId` - Cognito User Pool ID
- `UserPoolClientId` - Cognito User Pool Client ID

### 5. Configure Frontend

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your deployment outputs:
```env
REACT_APP_AWS_REGION=us-east-1
REACT_APP_API_URL=https://your-api-id.execute-api.us-east-1.amazonaws.com/dev
REACT_APP_USER_POOL_ID=your-user-pool-id
REACT_APP_USER_POOL_CLIENT_ID=your-user-pool-client-id
```

5. Start development server:
```bash
npm start
```

## CI/CD Setup

### GitHub Actions

1. **Add AWS Credentials to GitHub Secrets:**
   - Go to your GitHub repository
   - Navigate to Settings → Secrets and variables → Actions
   - Add the following secrets:
     - `AWS_ACCESS_KEY_ID`
     - `AWS_SECRET_ACCESS_KEY`

2. **Push to trigger deployment:**
   ```bash
   git push origin main  # Deploys to prod
   git push origin dev   # Deploys to dev
   ```

3. **Manual deployment:**
   - Go to Actions tab in GitHub
   - Select "Deploy Serverless API" workflow
   - Click "Run workflow"
   - Select stage (dev/prod)
   - Click "Run workflow"

## Frontend Deployment

### Option 1: AWS S3 + CloudFront

1. **Build the React app:**
```bash
cd frontend
npm run build
```

2. **Create S3 bucket:**
```bash
aws s3 mb s3://task-manager-frontend
```

3. **Enable static website hosting:**
```bash
aws s3 website s3://task-manager-frontend \
  --index-document index.html \
  --error-document index.html
```

4. **Upload build files:**
```bash
aws s3 sync build/ s3://task-manager-frontend --delete
```

5. **Set bucket policy for public read:**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::task-manager-frontend/*"
    }
  ]
}
```

6. **Optional: Set up CloudFront for CDN**

### Option 2: Netlify

1. **Install Netlify CLI:**
```bash
npm install -g netlify-cli
```

2. **Build the app:**
```bash
cd frontend
npm run build
```

3. **Deploy:**
```bash
netlify deploy --prod --dir=build
```

### Option 3: Vercel

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Deploy:**
```bash
cd frontend
vercel --prod
```

## Verification

### Test Backend Deployment

1. **Check Lambda functions:**
```bash
aws lambda list-functions --query "Functions[?contains(FunctionName, 'task-manager-api')]"
```

2. **Test API endpoint:**
```bash
curl -X GET https://your-api-url/tasks \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Test Frontend

1. Open the deployed URL
2. Sign up for a new account
3. Verify email with confirmation code
4. Sign in
5. Create a task
6. Test all CRUD operations

## Troubleshooting

### Deployment Issues

**Issue: Deployment fails with permission error**
- Solution: Verify AWS credentials and IAM permissions

**Issue: Stack already exists**
- Solution: Remove existing stack first: `serverless remove --stage dev`

**Issue: DynamoDB table creation fails**
- Solution: Check if table name already exists, use different stage name

### Runtime Issues

**Issue: 401 Unauthorized**
- Solution: Verify Cognito User Pool ID and Client ID in frontend `.env`
- Check that JWT token is being sent in Authorization header

**Issue: CORS errors**
- Solution: Verify API Gateway CORS configuration
- Check that frontend URL is allowed in CORS settings

**Issue: DynamoDB access denied**
- Solution: Verify Lambda execution role has DynamoDB permissions
- Check IAM role policies in `serverless.yml`

## Rollback

### Rollback Backend

1. **Remove current deployment:**
```bash
serverless remove --stage dev
```

2. **Deploy previous version:**
```bash
git checkout <previous-commit>
serverless deploy --stage dev
```

### Rollback Frontend

1. **Revert to previous build:**
```bash
cd frontend
git checkout <previous-commit>
npm run build
# Redeploy to your hosting platform
```

## Cleanup

### Remove All Resources

**Backend:**
```bash
serverless remove --stage dev
serverless remove --stage prod
```

**Frontend:**
- Delete S3 bucket (if using S3)
- Remove CloudFront distribution (if using CloudFront)
- Remove Netlify/Vercel deployment

## Cost Estimation

### Development Environment
- Lambda: ~$0.20 per million requests
- API Gateway: ~$3.50 per million requests
- DynamoDB: ~$1.25 per million read/write units
- Cognito: Free tier (50,000 MAU)

### Production Environment
- Similar pricing, scales with usage
- Consider reserved capacity for DynamoDB if predictable traffic
- CloudFront for frontend CDN: ~$0.085 per GB

## Best Practices

1. **Use separate AWS accounts** for dev and prod
2. **Enable CloudWatch alarms** for error rates
3. **Set up billing alerts** in AWS
4. **Use environment-specific configurations**
5. **Regular backups** of DynamoDB data
6. **Monitor CloudWatch logs** regularly
7. **Use AWS WAF** for API protection in production
8. **Enable API Gateway caching** for frequently accessed data

