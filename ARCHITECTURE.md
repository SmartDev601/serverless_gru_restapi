# Architecture Documentation

## System Architecture

### High-Level Overview

```
┌─────────────────┐
│   React App      │
│   (Frontend)     │
└────────┬─────────┘
         │ HTTPS
         │ JWT Token
         ▼
┌─────────────────┐
│  API Gateway     │
│  (REST API)      │
└────────┬─────────┘
         │
         ├─────────────────┐
         │                 │
         ▼                 ▼
┌─────────────┐   ┌──────────────┐
│   Lambda    │   │   Cognito    │
│  Functions  │   │  User Pool   │
└──────┬──────┘   └──────────────┘
       │
       ▼
┌─────────────┐
│  DynamoDB   │
│   Table     │
└─────────────┘
```

## Component Details

### 1. Frontend (React Application)

**Technology Stack:**
- React 18.2
- Material-UI 5.14
- React Router 6.20
- Axios 1.6
- AWS SDK v3 (Cognito)

**Key Features:**
- Responsive design (4+ breakpoints)
- Protected routes with authentication
- Real-time task management
- Filtering and sorting

**Responsive Breakpoints:**
- xs: 0px (Mobile)
- sm: 600px (Tablet)
- md: 960px (Laptop)
- lg: 1280px (Desktop)
- xl: 1920px (Large Desktop)

### 2. API Gateway

**Configuration:**
- REST API
- Cognito User Pool Authorizer
- CORS enabled
- Custom error responses

**Endpoints:**
- `/tasks` (POST, GET)
- `/tasks/{id}` (GET, PUT, DELETE)

### 3. Lambda Functions

**Functions:**
1. `createTask` - Creates a new task
2. `getTask` - Retrieves a single task
3. `listTasks` - Lists all tasks for a user (with filtering)
4. `updateTask` - Updates an existing task
5. `deleteTask` - Deletes a task

**Configuration:**
- Runtime: Node.js 18.x
- Memory: 512 MB
- Timeout: 30 seconds
- Environment variables for table names and Cognito config

### 4. DynamoDB

**Table Structure:**
- **Table Name:** `task-manager-api-tasks-{stage}`
- **Partition Key:** `userId` (String)
- **Sort Key:** `taskId` (String)
- **GSI:** `userId-createdAt-index`
  - Partition Key: `userId`
  - Sort Key: `createdAt`

**Access Patterns:**
1. Get task by userId + taskId
2. List all tasks for a user (sorted by createdAt)
3. Filter tasks by status/priority

### 5. AWS Cognito

**User Pool Configuration:**
- Email as username
- Email verification required
- Password policy:
  - Minimum 8 characters
  - Requires uppercase, lowercase, number, symbol
- User Pool Client with USER_PASSWORD_AUTH flow

**Authentication Flow:**
1. User signs up → Cognito sends verification code
2. User confirms with code → Account activated
3. User signs in → Receives JWT tokens
4. Frontend stores tokens → Includes in API requests
5. API Gateway validates token → Allows/denies request

### 6. CI/CD Pipeline

**GitHub Actions Workflow:**
```
Trigger (Push/Manual)
  ↓
Checkout Code
  ↓
Setup Node.js
  ↓
Install Dependencies
  ↓
Configure AWS Credentials
  ↓
Determine Stage (dev/prod)
  ↓
Deploy with Serverless Framework
  ↓
Output Deployment Info
```

**Deployment Stages:**
- **dev:** Development environment (default for non-main branches)
- **prod:** Production environment (main/master branch)

## Data Flow

### Create Task Flow
```
User → React App → API Gateway → Lambda (createTask) → DynamoDB
                                              ↓
                                    Response ← ┘
```

### Authentication Flow
```
User → React App → Cognito (Sign In) → JWT Tokens
                                              ↓
                                    Store in localStorage
                                              ↓
User → React App → API Gateway (with JWT) → Validate → Lambda
```

### List Tasks Flow
```
User → React App → API Gateway → Lambda (listTasks) → DynamoDB (Query)
                                              ↓
                                    Filter & Sort
                                              ↓
                                    Response ← ┘
```

## Security Architecture

### Authentication
- JWT tokens from Cognito
- Tokens stored in localStorage (consider httpOnly cookies for production)
- Token validation at API Gateway level

### Authorization
- User can only access their own tasks (enforced by userId in DynamoDB)
- Cognito User Pool authorizer validates all requests

### Data Isolation
- All DynamoDB queries filtered by userId
- No cross-user data access possible

## Scalability Considerations

### Lambda
- Auto-scales based on request volume
- Pay-per-request pricing model
- Cold start mitigation with provisioned concurrency (optional)

### DynamoDB
- On-demand billing mode
- Auto-scales based on traffic
- Global Secondary Index for efficient queries

### API Gateway
- Managed service, auto-scales
- Throttling configured per stage

## Cost Optimization

1. **DynamoDB:** On-demand pricing (pay per request)
2. **Lambda:** Pay per invocation and compute time
3. **API Gateway:** Pay per API call
4. **Cognito:** Free tier includes 50,000 MAU

## Monitoring & Logging

### CloudWatch Logs
- Lambda function logs
- API Gateway access logs (optional)

### CloudWatch Metrics
- Lambda invocations, errors, duration
- API Gateway request count, latency, errors
- DynamoDB read/write capacity, throttles

## Disaster Recovery

### Backup Strategy
- DynamoDB point-in-time recovery (optional)
- Infrastructure as Code (serverless.yml) for recreation

### High Availability
- All services are AWS managed and multi-AZ
- No single point of failure

## Future Enhancements

1. **Caching:** Add CloudFront for static assets
2. **Real-time:** WebSocket API for live updates
3. **Search:** Elasticsearch for full-text search
4. **Analytics:** CloudWatch Insights for query analysis
5. **Testing:** Integration tests with AWS SAM
6. **Monitoring:** CloudWatch Dashboards and Alarms
7. **CI/CD:** Add testing stages before deployment

