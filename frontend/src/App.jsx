import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import ImageUpload from './components/ImageUpload';
import Dashboard from './components/Dashboard';
import BeeCursor from './components/BeeCursor';

function App() {
  const [step, setStep] = useState('landing');
  const [darkMode, setDarkMode] = useState(true);
  const [uploadedImage, setUploadedImage] = useState(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className="min-h-screen transition-colors duration-500 font-sans app">
      <BeeCursor />
      <button 
        onClick={toggleDarkMode}
        className="fixed top-6 right-6 z-50 p-4 rounded-full glass-card hover:scale-110 transition-all duration-500 shadow-[0_0_20px_rgba(251,191,36,0.2)] border-white/10 group"
      >
        <div className={`text-2xl transition-all duration-700 ${darkMode ? 'rotate-[360deg] scale-110' : 'rotate-0'}`}>
          {darkMode ? '🌟' : '🌙'}
        </div>
      </button>

      {step === 'landing' && (
        <LandingPage onStart={() => setStep('upload')} />
      )}

      {step === 'upload' && (
        <ImageUpload 
          onImageUploaded={(img) => {
            setUploadedImage(img);
            setStep('dashboard');
          }} 
          onBack={() => setStep('landing')}
        />
      )}

      {step === 'dashboard' && (
        <Dashboard 
          image={uploadedImage} 
          onReset={() => {
            setUploadedImage(null);
            setStep('landing');
          }}
        />
      )}
    </div>
  );
}

export default App;
