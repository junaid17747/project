import { useState } from 'react';
import { Mail, Lock } from 'lucide-react';
import { SignupPage } from './components/SignupPage';
import { ForgotPasswordPage } from './components/ForgotPasswordPage';
import { CitizenDashboard } from './components/citizen/CitizenDashboard';
import { VolunteerDashboard } from './components/volunteer/VolunteerDashboard';
import { NGODashboard } from './components/ngo/NGODashboard';
import { IssuesProvider } from './contexts/IssuesContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { UserProvider } from './contexts/UserContext';
import { LanguageProvider } from './contexts/LanguageContext';
import logoImage from '../imports/WhatsApp_Image_2026-04-12_at_13.56.31.jpeg';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'signup' | 'forgot-password' | 'citizen-dashboard' | 'volunteer-dashboard' | 'ngo-dashboard'>('login');
  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple demo authentication
    if (loginData.username === 'citizen' && loginData.password === 'citizen123') {
      setCurrentPage('citizen-dashboard');
    } else if (loginData.username === 'volunteer' && loginData.password === 'volunteer123') {
      setCurrentPage('volunteer-dashboard');
    } else if (loginData.username === 'ngo' && loginData.password === 'ngo123') {
      setCurrentPage('ngo-dashboard');
    } else {
      alert('Invalid credentials. Please use demo credentials.');
    }
  };

  const handleLogout = () => {
    setCurrentPage('login');
    setLoginData({ username: '', password: '' });
  };

  if (currentPage === 'citizen-dashboard') {
    return (
      <ThemeProvider>
        <IssuesProvider>
          <UserProvider>
            <LanguageProvider>
              <CitizenDashboard onLogout={handleLogout} />
            </LanguageProvider>
          </UserProvider>
        </IssuesProvider>
      </ThemeProvider>
    );
  }

  if (currentPage === 'volunteer-dashboard') {
    return (
      <ThemeProvider>
        <IssuesProvider>
          <UserProvider>
            <LanguageProvider>
              <VolunteerDashboard onLogout={handleLogout} />
            </LanguageProvider>
          </UserProvider>
        </IssuesProvider>
      </ThemeProvider>
    );
  }

  if (currentPage === 'ngo-dashboard') {
    return (
      <ThemeProvider>
        <IssuesProvider>
          <UserProvider>
            <LanguageProvider>
              <NGODashboard onLogout={handleLogout} />
            </LanguageProvider>
          </UserProvider>
        </IssuesProvider>
      </ThemeProvider>
    );
  }

  if (currentPage === 'signup') {
    return <SignupPage onBackToLogin={() => setCurrentPage('login')} />;
  }

  if (currentPage === 'forgot-password') {
    return <ForgotPasswordPage onBackToLogin={() => setCurrentPage('login')} />;
  }

  return (
    <div className="size-full flex items-center justify-center bg-gray-900">
      <div className="w-full max-w-md px-6">
        <div className="bg-gray-800 rounded-2xl shadow-2xl p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img
              src={logoImage}
              alt="Communi-Link Logo"
              className="h-24 w-auto object-contain"
            />
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Username Input */}
            <div>
              <label htmlFor="username" className="sr-only">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-gray-500" />
                </div>
                <input
                  type="text"
                  id="username"
                  value={loginData.username}
                  onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                  placeholder="Username"
                  className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-500" />
                </div>
                <input
                  type="password"
                  id="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  placeholder="Password"
                  className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <button
                type="button"
                onClick={() => setCurrentPage('forgot-password')}
                className="text-sm text-[#3B82F6] hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#3B82F6] text-white py-3 rounded-lg hover:bg-[#2563EB] transition-colors"
            >
              Login
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center text-sm text-gray-400">
            Don't have an account?{' '}
            <button
              onClick={() => setCurrentPage('signup')}
              className="text-[#3B82F6] hover:underline"
            >
              Sign up
            </button>
          </div>

          {/* Demo Credentials */}
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4 mt-4">
            <h3 className="text-sm text-gray-300 mb-2">Demo Credentials</h3>
            <div className="space-y-1 text-xs text-gray-400">
              <p><span className="text-gray-500">Volunteer:</span> volunteer / volunteer123</p>
              <p><span className="text-gray-500">NGO:</span> ngo / ngo123</p>
              <p><span className="text-gray-500">Citizen:</span> citizen / citizen123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}