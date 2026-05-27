import React, { useState } from 'react';
import './index.css';
import Wizard from './components/Wizard/Wizard';
import LayoutPainel from './components/Painel/LayoutPainel';

function App() {
  const [currentView, setCurrentView] = useState('home'); // home, wizard, session

  return (
    <div className="container">
      <header className="app-header">
        <h1 className="app-title">Ariaaster Companion</h1>
        <p className="app-subtitle">Assistente Digital de Fichas</p>
      </header>

      <main>
        {currentView === 'home' && (
          <div className="glass-panel" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '16px' }}>Bem-vindo ao Ariaaster</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '32px', lineHeight: '1.6' }}>
              Elimine os cálculos complexos no papel e simplifique a sua experiência. 
              Crie seu personagem e gerencie seus atributos, magias e sobrevivência em tempo real.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={() => setCurrentView('wizard')}>
                Criar Personagem
              </button>
              <button className="btn btn-secondary" onClick={() => setCurrentView('session')}>
                Carregar Ficha Ativa
              </button>
            </div>
          </div>
        )}

        {currentView === 'wizard' && (
          <Wizard 
            onComplete={() => setCurrentView('session')} 
            onCancel={() => setCurrentView('home')} 
          />
        )}

        {currentView === 'session' && (
          <LayoutPainel onExit={() => setCurrentView('home')} />
        )}
      </main>
    </div>
  );
}

export default App;
