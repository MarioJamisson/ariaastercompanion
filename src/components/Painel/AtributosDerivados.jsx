import React from 'react';
import { useCharacter } from '../../context/CharacterContext';
import { calcularAtributosDerivados, obterBonusDeRaca } from '../../utils/rules';

export default function AtributosDerivados() {
  const { character } = useCharacter();
  
  const derivados = calcularAtributosDerivados(character.atributosBase);
  const bonus = obterBonusDeRaca(character.raca.macro, character.raca.especie);

  const stats = [
    { label: 'Razão (Sanidade)', value: derivados.razao },
    { label: 'Ambição', value: derivados.ambicao },
    { label: 'Carga Máx.', value: `${derivados.carga * 25} kg` },
    { label: 'Deslocamento', value: `${derivados.velocidade + bonus.atletismo}m` },
  ];

  return (
    <div className="glass-panel">
      <h3 style={{ marginBottom: '16px' }}>Atributos Derivados</h3>
      <div className="grid-4">
        {stats.map((stat, i) => (
          <div key={i} style={{ 
            background: 'rgba(0,0,0,0.2)', 
            padding: '16px', 
            borderRadius: '8px', 
            textAlign: 'center',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '8px' }}>{stat.label}</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
