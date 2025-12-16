const { CognitoIdentityProviderClient, AdminGetUserCommand } = require('@aws-sdk/client-cognito-identity-provider');

const cognitoClient = new CognitoIdentityProviderClient({ region: process.env.REGION });

const getUserIdFromEvent = (event) => {
  try {
    // Extract user ID from Cognito authorizer claims
    const claims = event.requestContext.authorizer.claims;
    return claims.sub || claims['cognito:username'];
  } catch (error) {
    throw new Error('Unauthorized: Unable to extract user ID');
  }
};

module.exports = {
  getUserIdFromEvent,
};

