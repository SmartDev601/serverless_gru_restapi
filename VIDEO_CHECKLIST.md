# Video Walkthrough Checklist

Use this checklist when creating your Loom video walkthrough.

## Introduction (2-3 minutes)
- [ ] Introduce yourself
- [ ] Explain the project (Task Manager application)
- [ ] Overview of what you'll cover in the video

## Architecture Overview (3-5 minutes)
- [ ] High-level architecture diagram
- [ ] Explain serverless architecture
- [ ] Show AWS services used (Lambda, API Gateway, DynamoDB, Cognito)
- [ ] Explain data flow

## Backend Walkthrough (10-15 minutes)
- [ ] Show project structure
- [ ] Explain `serverless.yml` configuration
  - [ ] Service configuration
  - [ ] Provider settings
  - [ ] Function definitions
  - [ ] Resource definitions (DynamoDB, Cognito)
  - [ ] IAM roles and permissions
- [ ] Walk through Lambda handlers (`src/handlers/tasks.js`)
  - [ ] Create task function
  - [ ] Get task function
  - [ ] List tasks function
  - [ ] Update task function
  - [ ] Delete task function
- [ ] Explain utility functions
  - [ ] DynamoDB client setup
  - [ ] Response helpers
  - [ ] Authentication utilities
- [ ] Show DynamoDB table design
  - [ ] Partition key and sort key
  - [ ] Global Secondary Index
  - [ ] Access patterns

## Frontend Walkthrough (10-15 minutes)
- [ ] Show React project structure
- [ ] Explain component architecture
  - [ ] TaskCard component
  - [ ] TaskForm component
  - [ ] PrivateRoute component
- [ ] Walk through pages
  - [ ] Login page
  - [ ] SignUp page
  - [ ] Tasks page (main page)
- [ ] Show services
  - [ ] API service (axios configuration)
  - [ ] Auth service (Cognito integration)
- [ ] Demonstrate responsive design
  - [ ] Show different screen sizes
  - [ ] Explain Material-UI breakpoints
- [ ] Show authentication flow
  - [ ] Sign up process
  - [ ] Email verification
  - [ ] Sign in process
  - [ ] Protected routes

## CI/CD Pipeline (5-7 minutes)
- [ ] Show GitHub Actions workflow file
- [ ] Explain deployment triggers
- [ ] Show multi-stage deployment logic
- [ ] Demonstrate manual workflow dispatch
- [ ] Show deployment process (if possible)

## Deployment & Testing (5-7 minutes)
- [ ] Show deployment command
- [ ] Show deployment outputs
- [ ] Configure frontend environment variables
- [ ] Start frontend application
- [ ] Live demonstration:
  - [ ] Sign up a new user
  - [ ] Verify email
  - [ ] Sign in
  - [ ] Create a task
  - [ ] View tasks
  - [ ] Edit a task
  - [ ] Filter tasks
  - [ ] Delete a task
  - [ ] Show responsive design on different screen sizes

## Additional Highlights (5-7 minutes)
- [ ] Show code organization
- [ ] Explain error handling
- [ ] Show security features
- [ ] Explain scalability considerations
- [ ] Show documentation structure
- [ ] Highlight any special features or optimizations

## Conclusion (1-2 minutes)
- [ ] Summarize key points
- [ ] Mention what could be added for production
- [ ] Thank the viewer

## Tips for Recording

1. **Preparation:**
   - Have the code open and ready
   - Test the application before recording
   - Have deployment outputs ready

2. **Recording:**
   - Speak clearly and at a moderate pace
   - Use screen annotations if helpful
   - Show code and UI simultaneously when possible
   - Pause between sections

3. **Content:**
   - Focus on demonstrating understanding
   - Explain "why" not just "what"
   - Show both code and running application
   - Highlight best practices

4. **Length:**
   - Aim for 30-45 minutes total
   - Can be split into multiple videos if needed
   - Quality over quantity

## Key Points to Emphasize

1. **Infrastructure as Code:** Show how everything is defined in `serverless.yml`
2. **No Direct DynamoDB Integration:** Emphasize Lambda functions handle all operations
3. **Security:** Show Cognito integration and protected routes
4. **Responsive Design:** Demonstrate on multiple screen sizes
5. **CI/CD:** Show automated deployment pipeline
6. **Code Quality:** Show organized structure and best practices
7. **Documentation:** Show comprehensive documentation

## Technical Details to Mention

- Serverless Framework version and features used
- AWS SDK v3 usage
- Material-UI component library
- React Router for navigation
- Axios for HTTP requests
- DynamoDB on-demand billing
- Cognito User Pool configuration
- API Gateway REST API (not HTTP API)
- GitHub Actions workflow

## Common Questions to Address

1. Why Serverless Framework over AWS SAM/CDK?
2. Why DynamoDB over RDS?
3. Why Material-UI over other libraries?
4. How does authentication work?
5. How is data isolated per user?
6. How does the CI/CD pipeline work?
7. What are the costs?
8. How would you scale this?

Good luck with your video! 🎥

