# Task Manager Frontend

React frontend application for the Task Manager API.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy `.env.example` to `.env` and fill in your AWS configuration:
```bash
cp .env.example .env
```

3. Update `.env` with your actual values:
   - `REACT_APP_API_URL`: Your API Gateway endpoint URL
   - `REACT_APP_USER_POOL_ID`: Your Cognito User Pool ID
   - `REACT_APP_USER_POOL_CLIENT_ID`: Your Cognito User Pool Client ID

4. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Deployment

You can deploy the `build` folder to:
- AWS S3 + CloudFront
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

