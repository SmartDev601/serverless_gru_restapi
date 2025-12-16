import { CognitoIdentityProviderClient, SignUpCommand, ConfirmSignUpCommand, InitiateAuthCommand, GetUserCommand } from '@aws-sdk/client-cognito-identity-provider';
import { config } from '../config/aws-config';

const cognitoClient = new CognitoIdentityProviderClient({
  region: config.cognito.REGION,
});

export const authService = {
  signUp: async (email, password) => {
    try {
      const command = new SignUpCommand({
        ClientId: config.cognito.USER_POOL_CLIENT_ID,
        Username: email,
        Password: password,
        UserAttributes: [
          {
            Name: 'email',
            Value: email,
          },
        ],
      });

      const response = await cognitoClient.send(command);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  confirmSignUp: async (email, confirmationCode) => {
    try {
      const command = new ConfirmSignUpCommand({
        ClientId: config.cognito.USER_POOL_CLIENT_ID,
        Username: email,
        ConfirmationCode: confirmationCode,
      });

      const response = await cognitoClient.send(command);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  signIn: async (email, password) => {
    try {
      const command = new InitiateAuthCommand({
        ClientId: config.cognito.USER_POOL_CLIENT_ID,
        AuthFlow: 'USER_PASSWORD_AUTH',
        AuthParameters: {
          USERNAME: email,
          PASSWORD: password,
        },
      });

      const response = await cognitoClient.send(command);
      
      if (response.AuthenticationResult) {
        const { IdToken, AccessToken, RefreshToken } = response.AuthenticationResult;
        localStorage.setItem('idToken', IdToken);
        localStorage.setItem('accessToken', AccessToken);
        localStorage.setItem('refreshToken', RefreshToken);
        return { success: true, data: response };
      }
      
      return { success: false, error: 'Authentication failed' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  signOut: () => {
    localStorage.removeItem('idToken');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('idToken');
  },

  getCurrentUser: async () => {
    try {
      const accessToken = localStorage.getItem('accessToken');
      if (!accessToken) {
        return null;
      }

      const command = new GetUserCommand({
        AccessToken: accessToken,
      });

      const response = await cognitoClient.send(command);
      return response;
    } catch (error) {
      return null;
    }
  },
};

