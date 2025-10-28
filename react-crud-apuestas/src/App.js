import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Teams from './pages/Teams';
import TeamDetail from './pages/TeamDetail';
import Players from './pages/Players';
import PlayerDetail from './pages/PlayerDetail';
import Bets from './pages/Bets';

export default function App(){
  return (
    <div className="app">
      <nav className="nav">
        <Link to="/">Equipos</Link>
        <Link to="/apuestas">Apuestas</Link>
      </nav>
      <main className="main">
        <Routes>
          <Route path="/" element={<Teams />} />
          <Route path="/equipos/:id" element={<TeamDetail />} />
          <Route path="/equipos/:id/jugadores" element={<Players />} />
          <Route path="/jugadores/:id" element={<PlayerDetail />} />
          <Route path="/apuestas" element={<Bets />} />
        </Routes>
      </main>
    </div>
  );
}
