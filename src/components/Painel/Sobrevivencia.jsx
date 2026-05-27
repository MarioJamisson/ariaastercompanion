import React from 'react';
import { useCharacter } from '../../context/CharacterContext';
import { obterPenalidadeSobrevivencia } from '../../utils/rules';

export default function Sobrevivencia() {
  const { character, incrementaSobrevivencia } = useCharacter();
  const { fome, sede, cansaco } = character.sobrevivencia;

  const renderBarra = (nome, valor, max = 10) => {
    const isFungy = character.raca.macro === 'Fungy / Flora' && nome.toLowerCase() === 'fome';
    const penalidade = obterPenalidadeSobrevivencia(valor);
    
    return (
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontWeight: '500' }}>{nome}</span>
          <span style={{ color: penalidade < 0 ? 'var(--danger)' : 'var(--text-muted)' }}>
            {valor}/{max} {penalidade < 0 && `(Teste ${penalidade})`}
            {isFungy && <span style={{ color: 'var(--success)', marginLeft: '8px' }}>(Imune)</span>}
          </span>
        </div>
        
        <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>
          {Array.from({ length: max }).map((_, i) => {
            const isActive = i < valor;
            const color = valor > 6 ? 'var(--danger)' : valor > 3 ? 'var(--warning)' : 'var(--accent-primary)';
            return (
              <div 
                key={i} 
                style={{ 
                  height: '8px', 
                  flex: 1, 
                  background: isActive ? color : 'rgba(255,255,255,0.1)', 
                  borderRadius: '2px' 
                }} 
              />
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn btn-secondary" 
            style={{ flex: 1, padding: '4px' }} 
            onClick={() => incrementaSobrevivencia(nome.toLowerCase(), -1)}
            disabled={isFungy}
          >
            -
          </button>
          <button 
            className="btn btn-secondary" 
            style={{ flex: 1, padding: '4px' }} 
            onClick={() => incrementaSobrevivencia(nome.toLowerCase(), 1)}
            disabled={isFungy}
          >
            +
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="glass-panel">
      <h3 style={{ marginBottom: '16px', color: 'var(--accent-secondary)' }}>Sobrevivência</h3>
      {renderBarra('Cansaço', cansaco)}
      {renderBarra('Fome', fome)}
      {renderBarra('Sede', sede)}
    </div>
  );
}
