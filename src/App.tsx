
import { useState } from 'react';
import { useAuth } from 'react-oidc-context';
import { fromCognitoIdentityPool } from '@aws-sdk/credential-providers';

function App() {
  const auth = useAuth();

  const [credentialsStatus, setCredentialsStatus] = useState('');
  const [loadingCredentials, setLoadingCredentials] = useState(false);

  const getTemporaryCredentials = async () => {
    if (!auth.user?.id_token) {
      setCredentialsStatus('Please sign in first.');
      return;
    }

    setLoadingCredentials(true);
    setCredentialsStatus('');

    try {
      const credentialsProvider = fromCognitoIdentityPool({
        clientConfig: {
          region: 'eu-central-1',
        },
        identityPoolId:
          'eu-central-1:2666b6b7-7d81-42c4-b1c3-a3427489f845',
        logins: {
          'cognito-idp.eu-central-1.amazonaws.com/eu-central-1_lhkhwdVaB':
            auth.user.id_token,
        },
      });

      const credentials = await credentialsProvider();

      if (credentials.accessKeyId && credentials.sessionToken) {
        setCredentialsStatus(
          'Success! Temporary AWS credentials received. IAM Role: ind-cognito-authenticated-role'
        );
      }
    } catch (error) {
      console.error('Credentials error:', error);
      setCredentialsStatus(
        error instanceof Error
          ? `Error: ${error.message}`
          : 'Failed to get temporary credentials.'
      );
    } finally {
      setLoadingCredentials(false);
    }
  };

  const signOutRedirect = async () => {
    const clientId = '30msiuohm78tif3hcp55fmqhm6';
    const logoutUri = 'http://localhost:5173/';
    const cognitoDomain =
      'https://eu-central-1lhkhwdvab.auth.eu-central-1.amazoncognito.com';

    try {
      await auth.removeUser();

      const logoutUrl = new URL('/logout', cognitoDomain);
      logoutUrl.searchParams.set('client_id', clientId);
      logoutUrl.searchParams.set('logout_uri', logoutUri);

      window.location.replace(logoutUrl.toString());
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (auth.isLoading) {
    return <main className="container">Loading...</main>;
  }

  if (auth.error) {
    return (
      <main className="container">
        <h1>Authentication error</h1>
        <p>{auth.error.message}</p>
        <button onClick={() => auth.signinRedirect()}>
          Try again
        </button>
      </main>
    );
  }

  return (
    <main className="container">
      <div className="card">
        <h1>Amazon Cognito Auth Demo</h1>
        <p>Amazon Cognito authentication with React</p>

        {auth.isAuthenticated ? (
          <>
            <h2>Welcome!</h2>
            <p>Email: {auth.user?.profile.email}</p>
            <p>Status: Authenticated</p>

            <button
              type="button"
              onClick={getTemporaryCredentials}
              disabled={loadingCredentials}
            >
              {loadingCredentials
                ? 'Getting credentials...'
                : 'Get AWS Temporary Credentials'}
            </button>

            {credentialsStatus && <p>{credentialsStatus}</p>}

            <button type="button" onClick={signOutRedirect}>
              Sign out
            </button>
          </>
        ) : (
          <>
            <h2>You are not signed in</h2>
            <p>Sign in to access your account.</p>

            <button
              type="button"
              onClick={() => auth.signinRedirect()}
            >
              Sign in / Sign up
            </button>
          </>
        )}
      </div>
    </main>
  );
}

export default App;
