import React from 'react';
import Router from './Router';
import CookieBanner from './components/CookieBanner';

const App: React.FC = () => {
  return (
    <>
      <Router />
      <CookieBanner />
    </>
  );
};

export default App;
