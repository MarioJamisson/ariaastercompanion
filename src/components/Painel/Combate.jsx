import React from 'react';
import { useCharacter } from '../../context/CharacterContext';

export default function Combate({ isTecnologica }) {
  const { character, updateSection } = useCharacter();
  const { status, customizacao, sobrevivencia } = character;

  // Trava de Defeito: Desnutrido
  const hasDesnutrido = customizacao.defeitos.includes('d1');
  const fomeCritica = sobrevivencia.fome > 6;
  const bloquearAtaque = hasDesnutrido && fomeCritica;

  const handleStatusChange = (stat, amount) => {
    updateSection('status', { [stat]: status[stat] + amount });
  };

  const hpLabel = isTecnologica ? 'PR (Resistência)' : 'HP (Vida)';
  const mpLabel = isTecnologica ? 'EP (Energia)' : 'MP (Mana)';

  return (
    <div className="glass-panel">
      <h3 style={{ marginBottom: '16px', color: 'var(--accent-primary)' }}>Status Base (Combate)</h3>
      
      <div className="grid-2">
        <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
          <div style={{ color: 'var(--danger)', fontWeight: 'bold', marginBottom: '8px' }}>{hpLabel}</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>
            {status.hp} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {status.maxHp}</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-danger" style={{ padding: '4px 12px' }} onClick={() => handleStatusChange('hp', -1)}>-1</button>
            <button className="btn btn-secondary" style={{ padding: '4px 12px' }} onClick={() => handleStatusChange('hp', 1)}>+1</button>
          </div>
        </div>

        <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
          <div style={{ color: '#60a5fa', fontWeight: 'bold', marginBottom: '8px' }}>{mpLabel}</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>
            {status.mp} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {status.maxMp}</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-secondary" style={{ color: '#60a5fa', borderColor: '#60a5fa', padding: '4px 12px' }} onClick={() => handleStatusChange('mp', -1)}>-1</button>
            <button className="btn btn-secondary" style={{ padding: '4px 12px' }} onClick={() => handleStatusChange('mp', 1)}>+1</button>
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ marginTop: '24px' }}>
        <div style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Ataque Base</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{status.atk}</div>
          <button 
            className={`btn ${bloquearAtaque ? 'btn-danger' : 'btn-primary'}`} 
            style={{ marginTop: '12px', width: '100%' }}
            disabled={bloquearAtaque}
          >
            {bloquearAtaque ? 'Fraqueza (Bloqueado)' : 'Atacar'}
          </button>
        </div>

        <div style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Defesa (Absorção)</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{status.def}</div>
          <button className="btn btn-secondary" style={{ marginTop: '12px', width: '100%' }}>
            Defender
          </button>
        </div>
      </div>
    </div>
  );
}
