import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaLock } from 'react-icons/fa';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle forgot password logic here
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Fullscreen background image */}
      <img src="/src/assets/auth-bg.jpg" alt="background" className="fixed inset-0 w-full h-full object-cover object-center z-0" />
      {/* Overlay for darken effect (optional) */}
      <div className="fixed inset-0 bg-black/40 z-0" />
      {/* Form container */}
      <div className="relative z-10 bg-white backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md mx-4">
        <div className="text-center mb-8">
          <FaLock className="text-blue-500 text-4xl mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800">Forgot Password</h2>
          <p className="text-gray-600 mt-2">Enter your email to reset your password</p>
        </div>
        {submitted ? (
          <div className="text-center text-green-600 font-medium py-8">
            If your email is registered, you will receive a password reset link.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className='flex flex-row items-center gap-4'>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
                placeholder='Email'
              />
            </div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Send Reset Link
            </button>
          </form>
        )}
        <p className="mt-6 text-center text-sm text-gray-600">
          Remember your password?{' '}
          <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword; 