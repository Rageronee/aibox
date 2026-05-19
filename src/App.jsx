import React, { useState } from 'react';
import Header from './components/layout/Header';
import StepProgress from './components/layout/StepProgress';
import LoginModal from './components/modals/LoginModal';
import ProfileHub from './components/screens/ProfileHub';
import LandingPage from './components/screens/Step1_Landing';
import IdleScreen from './components/screens/Step2_Idle';
import WelcomeScreen from './components/screens/Step3_Welcome';
import PackageSelect from './components/screens/Step4_PackageSelect';
import Payment from './components/screens/Step5_Payment';
import Capture from './components/screens/Step6_Capture';
import Filters from './components/screens/Step7_Filters';
import Share from './components/screens/Step8_Share';
import { CameraProvider } from './hooks/useCamera';

function App() {
  const [currentView, setCurrentView] = useState('flow'); // 'flow' or 'profile'
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(false);
  
  // App Data State
  const [points, setPoints] = useState(2500);
  const [capturedImages, setCapturedImages] = useState([]);

  const goToStep = (step) => {
    setCurrentStep(step);
    window.scrollTo(0, 0);
  };

  const handleStartCreating = () => {
    if (!isLoggedIn) {
      setPendingNavigation(true);
      setShowLogin(true);
    } else {
      goToStep(2);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowLogin(false);
    if (pendingNavigation && currentStep === 1) {
      goToStep(2);
      setPendingNavigation(false);
    }
  };

  return (
    <CameraProvider active={currentView === 'flow' && (currentStep === 3 || currentStep === 6)}>
      {/* Show header only on Landing Page (Step 1) or Profile Hub */}
      {(currentStep === 1 || currentView === 'profile') && (
        <Header 
          isLoggedIn={isLoggedIn} 
          onLoginClick={() => setShowLogin(true)} 
          onProfileClick={() => setCurrentView('profile')}
          isLandingPage={currentStep === 1 && currentView === 'flow'}
          onLinkClick={(sectionId) => {
            setCurrentView('flow');
            goToStep(1);
            setTimeout(() => {
              const element = document.getElementById(sectionId);
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }, 100);
          }}
        />
      )}
      
      {currentView === 'flow' && currentStep > 1 && <StepProgress currentStep={currentStep} />}

      {currentView === 'flow' && (
        <>
          {currentStep === 1 && <LandingPage onNext={handleStartCreating} />}
          {currentStep === 2 && <IdleScreen onNext={() => goToStep(3)} />}
          {currentStep === 3 && <WelcomeScreen onNext={() => goToStep(4)} onBack={() => goToStep(2)} />}
          {currentStep === 4 && <PackageSelect onNext={() => goToStep(5)} onBack={() => goToStep(3)} />}
          {currentStep === 5 && <Payment onNext={() => goToStep(6)} onBack={() => goToStep(4)} />}
          {currentStep === 6 && <Capture onNext={() => goToStep(7)} onBack={() => goToStep(5)} setCapturedImages={setCapturedImages} />}
          {currentStep === 7 && <Filters onNext={() => goToStep(8)} onBack={() => goToStep(6)} capturedImages={capturedImages} />}
          {currentStep === 8 && <Share onNext={() => goToStep(1)} />}
        </>
      )}

      {currentView === 'profile' && (
        <ProfileHub 
          onClose={() => setCurrentView('flow')} 
          points={points} 
          setPoints={setPoints} 
        />
      )}

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onSuccess={handleLoginSuccess} />}
    </CameraProvider>
  );
}

export default App;
