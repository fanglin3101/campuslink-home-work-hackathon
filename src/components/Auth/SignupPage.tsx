import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';

const SignupPage: React.FC = () => {
  const [isSignup, setIsSignup] = useState(true);

  const switchToLogin = () => setIsSignup(false);
  const switchToSignup = () => setIsSignup(true);

  return (
    <>
      {isSignup ? (
        <SignupForm onSwitchToLogin={switchToLogin} />
      ) : (
        <LoginForm onSwitchToSignup={switchToSignup} />
      )}
    </>
  );
};

export default SignupPage;
