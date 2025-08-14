import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Thijn's Game PC Shop</h1>
      <p>Welkom bij mijn shop! Selecteer hieronder je gewenste Game PC specs.</p>
      <a href="mailto:thijn.tensen10@gmail.com" className="bg-blue-500 text-white px-4 py-2 mt-4 inline-block rounded">
        Bestel nu
      </a>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
