# Task Manager - Full-Stack Serverless Application

A complete full-stack REST API application built with AWS Serverless Framework, featuring a React frontend with CRUD functionality, AWS Cognito authentication, and CI/CD pipeline.

## 🏗️ Architecture

### Backend
- **AWS Lambda**: Serverless functions for CRUD operations
- **API Gateway**: REST API endpoints with Cognito authorization
- **DynamoDB**: NoSQL database for task storage
- **AWS Cognito**: User authentication and authorization
- **Serverless Framework**: Infrastructure as Code

### Frontend
- **React**: Modern UI framework
- **Material-UI**: Component library for responsive design
- **Axios**: HTTP client for API communication
- **React Router**: Client-side routing

### CI/CD
- **GitHub Actions**: Automated deployment pipeline
- **Multi-stage deployments**: Dev and Prod environments

## 📋 Features

- ✅ Complete CRUD operations (Create, Read, Update, Delete)
- ✅ User authentication with AWS Cognito (Sign up, Sign in)
- ✅ Protected routes (all pages require authentication except login/signup)
- ✅ Responsive design (4+ device sizes)
- ✅ Task filtering by status and priority
- ✅ Modern, visually appealing UI
- ✅ CI/CD pipeline with GitHub Actions
- ✅ Multi-stage deployments (dev/prod)

## 🚀 Quick Start

### Prerequisites

- Node.js 18.x or higher
- AWS CLI configured with appropriate credentials
- AWS Account with permissions for:
  - Lambda
  - API Gateway
  - DynamoDB
  - Cognito
  - CloudFormation
- Serverless Framework CLI: `npm install -g serverless`

### Backend Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Deploy to AWS:**
```bash
# Deploy to dev stage
npm run deploy:dev

# Or deploy to prod stage
npm run deploy:prod
```

3. **Get deployment outputs:**
After deployment, note the following outputs:
- API Gateway URL
- User Pool ID
- User Pool Client ID

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
Create a `.env` file in the `frontend` directory:
```env
REACT_APP_AWS_REGION=us-east-1
REACT_APP_API_URL=https://your-api-id.execute-api.us-east-1.amazonaws.com/dev
REACT_APP_USER_POOL_ID=your-user-pool-id
REACT_APP_USER_POOL_CLIENT_ID=your-user-pool-client-id
```

4. **Start development server:**
```bash
npm start
```

The application will open at `http://localhost:3000`

## 📁 Project Structure

```
.
├── serverless.yml              # Serverless Framework configuration
├── package.json                # Backend dependencies
├── src/
│   ├── handlers/
│   │   └── tasks.js            # Lambda handlers for CRUD operations
│   └── utils/
│       ├── dynamodb.js         # DynamoDB client setup
│       ├── response.js         # Response helpers
│       └── auth.js             # Authentication utilities
├── frontend/
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── pages/              # Page components
│   │   ├── services/           # API and auth services
│   │   └── config/             # Configuration files
│   └── package.json            # Frontend dependencies
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Actions CI/CD pipeline
├── scripts/
│   ├── deploy.sh               # Deployment script
│   └── get-outputs.sh          # Get stack outputs script
└── README.md                   # This file
```

## 🔐 API Endpoints

All endpoints require Cognito authentication via Bearer token.

### Tasks API

- `POST /tasks` - Create a new task
- `GET /tasks` - List all tasks (supports query params: `status`, `priority`)
- `GET /tasks/{id}` - Get a specific task
- `PUT /tasks/{id}` - Update a task
- `DELETE /tasks/{id}` - Delete a task

### Request/Response Examples

**Create Task:**
```json
POST /tasks
{
  "title": "Complete project",
  "description": "Finish the serverless project",
  "priority": "high",
  "dueDate": "2024-12-31"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "userId": "user-id",
    "taskId": "task-id",
    "title": "Complete project",
    "description": "Finish the serverless project",
    "priority": "high",
    "status": "pending",
    "dueDate": "2024-12-31",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## 🎨 Frontend Features

### Responsive Design
The application is fully responsive and optimized for:
- Mobile phones (320px - 600px)
- Tablets (600px - 960px)
- Laptops (960px - 1280px)
- Desktops (1280px+)

### UI Components
- **Task Cards**: Visual representation of tasks with priority and status indicators
- **Task Form**: Modal dialog for creating/editing tasks
- **Filtering**: Filter tasks by status and priority
- **Authentication**: Sign up and sign in pages with email verification

## 🌐 Application Entry Point

### React Application URL

**Local Development:**
- Entry Point URL: `http://localhost:3000`

**Production Deployment:**
- Entry Point URL: `[YOUR_DEPLOYED_URL_HERE]`
  - Example: `https://task-manager-app.netlify.app`
  - Or: `https://your-domain.com`
  - Or: `https://your-cloudfront-url.cloudfront.net`

> **Note:** After deploying the React application to your chosen hosting platform (Netlify, Vercel, AWS S3+CloudFront, etc.), update this section with the actual production URL.

### Backend API Endpoint

**API Gateway URL:**
- Development: `https://[api-id].execute-api.us-east-1.amazonaws.com/dev`
- Production: `https://[api-id].execute-api.us-east-1.amazonaws.com/prod`

> **Note:** Get the actual API Gateway URL from the deployment outputs after running `npm run deploy:dev` or `npm run deploy:prod`.

## 🔄 CI/CD Pipeline

The GitHub Actions workflow automatically deploys on push to `main`/`master` branch:

1. **Triggers:**
   - Push to `main`/`master` → Deploys to `prod`
   - Push to other branches → Deploys to `dev`
   - Manual workflow dispatch with stage selection

2. **Steps:**
   - Checkout code
   - Setup Node.js
   - Install dependencies
   - Configure AWS credentials
   - Deploy to AWS

### Setup GitHub Actions

1. Add AWS credentials to GitHub Secrets:
   - `AWS_ACCESS_KEY_ID`
   - `AWS_SECRET_ACCESS_KEY`

2. Push to trigger deployment:
```bash
git push origin main
```

3. **CI/CD Screenshots:**
   - After the first successful deployment, take screenshots of:
     - GitHub Actions workflow run
     - Deployment logs
     - Successful deployment status
   - Add these screenshots to the README or a separate `CI_CD_SCREENSHOTS.md` file

3. **CI/CD Screenshots:**
   - After the first successful deployment, take screenshots of:
     - GitHub Actions workflow run
     - Deployment logs
     - Successful deployment status
   - Add these screenshots to the README or a separate `CI_CD_SCREENSHOTS.md` file

## 🧪 Testing

### Backend Testing
```bash
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment

**Using npm scripts:**
```bash
npm run deploy:dev   # Deploy to dev
npm run deploy:prod  # Deploy to prod
```

**Using Serverless CLI:**
```bash
serverless deploy --stage dev
serverless deploy --stage prod
```

**Using deployment script:**
```bash
./scripts/deploy.sh dev us-east-1
```

### Frontend Deployment

Build the production bundle:
```bash
cd frontend
npm run build
```

Deploy the `build` folder to your preferred hosting:
- **AWS S3 + CloudFront**
- **Netlify**
- **Vercel**
- **GitHub Pages**

## 🔧 Configuration

### Environment Variables

**Backend:**
- Set via `serverless.yml` or AWS environment
- Dynamically configured per stage

**Frontend:**
- Set in `.env` file (see `frontend/.env.example`)

### AWS Resources

The Serverless Framework automatically creates:
- DynamoDB table with GSI
- Cognito User Pool and Client
- API Gateway REST API
- Lambda functions (5 functions)
- IAM roles and policies

## 📝 Task Model

```javascript
{
  userId: string,        // Cognito user ID
  taskId: string,        // Unique task ID
  title: string,         // Task title (required)
  description: string,   // Task description
  priority: string,      // 'low' | 'medium' | 'high'
  status: string,        // 'pending' | 'in-progress' | 'completed'
  dueDate: string,      // ISO date string (optional)
  createdAt: string,    // ISO timestamp
  updatedAt: string     // ISO timestamp
}
```

## 🛠️ Development

### Local Development

**Backend:**
```bash
# Install dependencies
npm install

# Deploy to dev
npm run deploy:dev

# View logs
npm run logs -f createTask
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

### Debugging

**Lambda Logs:**
```bash
serverless logs -f createTask --tail
```

**API Gateway:**
- Check CloudWatch logs in AWS Console
- Use API Gateway test feature

## 📊 Monitoring

- **CloudWatch Logs**: Lambda function logs
- **CloudWatch Metrics**: API Gateway and Lambda metrics
- **DynamoDB Metrics**: Table performance metrics

## 🔒 Security

- All API endpoints protected with Cognito authorization
- CORS configured for frontend domain
- IAM roles with least privilege principle
- Password policy enforced (8+ chars, uppercase, lowercase, number, symbol)

## 🚨 Troubleshooting

### Common Issues

1. **Deployment fails:**
   - Check AWS credentials
   - Verify IAM permissions
   - Check CloudFormation stack status

2. **API returns 401:**
   - Verify Cognito token is valid
   - Check token expiration
   - Ensure User Pool ID matches

3. **CORS errors:**
   - Verify API Gateway CORS configuration
   - Check frontend API URL

4. **DynamoDB errors:**
   - Verify table exists
   - Check IAM permissions
   - Verify table name in environment variables

## 🎥 Video Walkthrough

**Required:** A video walkthrough must be recorded using [Loom.com](https://www.loom.com) demonstrating:
- Application architecture
- Code structure and organization
- Infrastructure as Code (serverless.yml)
- CI/CD pipeline setup and execution
- Frontend features and responsive design
- Deployment process
- Any additional areas to highlight skills

**Guidance:** See `VIDEO_CHECKLIST.md` for a detailed checklist of what to cover in the video.

**Video URL:** [Add your Loom video URL here after recording]

## 📚 Additional Resources

- [Serverless Framework Docs](https://www.serverless.com/framework/docs)
- [AWS Lambda Docs](https://docs.aws.amazon.com/lambda/)
- [AWS API Gateway Docs](https://docs.aws.amazon.com/apigateway/)
- [AWS Cognito Docs](https://docs.aws.amazon.com/cognito/)
- [Material-UI Docs](https://mui.com/)

---

**Note:** Remember to update the frontend `.env` file with your actual AWS resource IDs after deploying the backend!
