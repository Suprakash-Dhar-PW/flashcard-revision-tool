import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DeckPage from './pages/DeckPage';
import CreateCardPage from './pages/CreateCardPage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="flex-1 flex flex-col items-center">
        <Routes>
          <Route path="/" element={<DeckPage />} />
          <Route path="/create" element={<CreateCardPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
