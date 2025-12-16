// AWS Configuration
// Replace these values with your actual API Gateway endpoint and Cognito details
// These will be populated after deploying the serverless backend

export const config = {
  apiGateway: {
    REGION: process.env.REACT_APP_AWS_REGION || 'us-east-1',
    URL: process.env.REACT_APP_API_URL || 'https://your-api-id.execute-api.us-east-1.amazonaws.com/dev',
  },
  cognito: {
    REGION: process.env.REACT_APP_AWS_REGION || 'us-east-1',
    USER_POOL_ID: process.env.REACT_APP_USER_POOL_ID || '',
    USER_POOL_CLIENT_ID: process.env.REACT_APP_USER_POOL_CLIENT_ID || '',
  },
};

