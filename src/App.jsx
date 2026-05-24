import React, { useState } from 'react';
import Landing from './pages/Landing';
import Footer from './components/Footer'; // Import your new footer component

function App() {
  const [showMainApp, setShowMainApp] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      {showMainApp ? (
        /* Main Dashboard Content Layout */
        <div className="flex-grow">
          <div className="p-6">
            <h1 className="text-2xl font-black text-amber-500">ELITE LIFTZ DASHBOARD</h1>
            {/* Aapke doosre components yahan aayenge */}
          </div>
          
          {/* Footer inside the dashboard pages */}
          <Footer />
        </div>
      ) : (
        /* Your Landing Intro Grid Page Layout */
        <div className="flex-grow flex flex-col justify-between">
          <Landing onStart={() => setShowMainApp(true)} />
          
          {/* Footer visible on Landing page too if required */}
          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;