import React, { useState, useEffect } from 'react';
import ResumeForm from './components/ResumeForm';
import ProjectWorkspace from './components/ProjectWorkspace';
import LoginSignup from './components/LoginSignup';
import { PortfolioConfig, GenerationResult } from './types';
import { generatePortfolio } from './services/gemini';
import { authService } from './services/auth';
import { motion, AnimatePresence } from 'motion/react';
import SandboxTester from './test/SandboxTester';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const [testMode, setTestMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (authService.isAuthenticated()) {
          await authService.getCurrentUser();
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.log('Auth check failed, logging out');
        authService.logout();
        setIsAuthenticated(false);
      } finally {
        setAuthLoading(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('test') === 'sandbox') {
      setTestMode(true);
    }
  }, []);

  const loadingMessages = [
    "Analyzing your professional background...",
    "Architecting the project structure...",
    "Designing the visual interface...",
    "Writing clean, responsive code...",
    "Polishing the final details...",
    "Almost there! Finalizing the assets..."
  ];

  const handleGenerate = async (config: PortfolioConfig) => {
    setIsLoading(true);
    setLoadingStep(0);
    
    const interval = setInterval(() => {
      setLoadingStep(prev => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
    }, 3000);

    try {
      const generationResult = await generatePortfolio(config);
      setResult(generationResult);
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Something went wrong during generation. Please try again.");
    } finally {
      clearInterval(interval);
      setIsLoading(false);
    }
  };

  if (testMode) {
    return <SandboxTester />;
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-brand-500 rounded-full border-t-transparent animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <LoginSignup 
        onSuccess={() => setIsAuthenticated(true)} 
      />
    );
  }

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <AnimatePresence mode="wait">
        {result ? (
          <ProjectWorkspace 
            key="workspace"
            result={result} 
            onBack={() => setResult(null)}
            onLogout={handleLogout}
          />
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ResumeForm 
              onGenerate={handleGenerate} 
              isLoading={isLoading}
            />
            
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
              >
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  className="bg-white rounded-2xl p-12 max-w-md"
                >
                  <div className="flex flex-col items-center gap-6">
                    <div className="relative w-16 h-16">
                      <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-brand-500 rounded-full border-t-transparent animate-spin"></div>
                    </div>
                    <h3 className="text-xl font-bold text-center">{loadingMessages[loadingStep]}</h3>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <motion.div
                        className="bg-brand-500 h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
