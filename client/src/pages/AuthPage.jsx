import React, { useState } from 'react';
import SignupForm from '../components/SignupForm';
import LoginForm from '../components/LoginForm';
// We no longer need to import the shared 'Button' component here.

// ====================================================================
// 1. Define your new, unique button component right here.
// It won't affect any other part of your app.
// ====================================================================
function AuthToggleButton({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className='bg-blue-700 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300'
    >
      {text}
    </button>
  );
}
// ====================================================================


function AuthPage() {
  const formAuth = {
    signup: <SignupForm />,
    login: <LoginForm />,
  };

  const [formKey, setFormKey] = useState('login');

  const handleToggleForm = () => {
    setFormKey(prevKey => (prevKey === 'login' ? 'signup' : 'login'));
  };

  // Determine the text for our new button based on the current form
  const buttonText = formKey === 'login' ? 'Create an Account' : 'Login Instead';

  return (
    <div className="wrapper w-full h-screen bg-zinc-950 relative">
      
      {/* Position the toggle button at the top right */}
      <div className="absolute top-4 right-4 z-20">
        
        {/* 2. Use your new AuthToggleButton component */}
        <AuthToggleButton 
          text={buttonText} 
          onClick={handleToggleForm} 
        />
        
      </div>

      <div className="form-wrapper w-full h-full flex items-center justify-center">
        {/* Render the correct form using the formKey */}
        {formAuth[formKey]}
      </div>
    </div>
  );
}

export default AuthPage;