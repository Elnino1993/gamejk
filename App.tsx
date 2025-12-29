import React from 'react';

const App = () => {
  // Redirection logic is now handled in index.html to ensure it happens 
  // with a single request (the initial HTML load) and avoids loading JS bundles if possible.
  return (
    <div className="min-h-screen w-full bg-white flex items-center justify-center p-4">
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/1/13/OnlyFans_logo.svg" 
        alt="OnlyFans" 
        className="w-64 md:w-80 max-w-full h-auto object-contain"
      />
    </div>
  );
};

export default App;