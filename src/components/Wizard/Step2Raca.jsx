import React from 'react';
import { useCharacter } from '../../context/CharacterContext';
import { racasMap, especiesDetalhes } from '../../utils/rules';

export default function Step2Raca() {
  const { character, updateSection } = useCharacter();

  const handleMacroChange = (e) => {
    updateSection('raca', { macro: e.target.value, especie: '' });
  };

  const handleEspecieChange = (esp) => {
    const detalhes = especiesDetalhes[esp];
    if (detalhes) {
      updateSection('raca', { macro: character.raca.macro, especie: esp });
      updateSection('conceito', {
        reino: detalhes.reino,
        origem: detalhes.origem,
        altura: detalhes.altura,
        idade: detalhes.idade,
        peso: detalhes.peso,
      });
    } else {
      updateSection('raca', { macro: character.raca.macro, especie: esp });
    }
  };

  const especiesDisponiveis = racasMap[character.raca.macro] || [];
  const det = especiesDetalhes[character.raca.especie];

  return (
    <div className="wizard-step animation-fade-in">
      <h3 style={{ marginBottom: '8px', color: 'var(--accent-primary)' }}>2. Raça e Espécie</h3>
      <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
        Sua raça e espécie definem sua biologia, reino natal e habilidades biológicas exclusivas.
      </p>

      <div className="input-group">
        <label className="input-label" htmlFor="macro">Macro Raça (16 Raças)</label>
        <select
          id="macro"
          name="macro"
          className="select-field"
          value={character.raca.macro}
          onChange={handleMacroChange}
        >
          <option value="">Selecione a Macro Raça...</option>
          {Object.keys(racasMap).map(raca => (
            <option key={raca} value={raca}>{raca}</option>
          ))}
        </select>
      </div>

      {character.raca.macro && (
        <div className="input-group" style={{ marginTop: '20px' }}>
          <label className="input-label">Espécie Específica</label>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
            gap: '12px',
            marginTop: '8px'
          }}>
            {especiesDisponiveis.map(esp => (
              <label key={esp} style={{
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                background: character.raca.especie === esp ? 'var(--accent-glow)' : 'rgba(0,0,0,0.3)',
                padding: '12px',
                borderRadius: '8px',
                cursor: 'pointer',
                border: character.raca.especie === esp ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
                transition: 'all 0.2s ease',
                userSelect: 'none'
              }}>
                <input 
                  type="radio" 
                  name="especie" 
                  value={esp} 
                  checked={character.raca.especie === esp}
                  onChange={() => handleEspecieChange(esp)}
                  style={{ display: 'none' }}
                />
                <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{esp}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Exibição reativa das peculiaridades e automações */}
      {character.raca.especie && det && (
        <div style={{ 
          marginTop: '24px', 
          padding: '16px', 
          background: 'rgba(218, 44, 44, 0.08)', 
          borderLeft: '4px solid var(--accent-primary)', 
          borderRadius: '4px' 
        }}>
          <h4 style={{ color: 'var(--accent-secondary)', marginBottom: '8px', fontSize: '0.95rem', fontFamily: 'var(--font-title)' }}>
            Propriedades Biológicas de {character.raca.especie}
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '12px', fontSize: '0.85rem' }}>
            <div><strong>Reino:</strong> {det.reino}</div>
            <div><strong>Origem:</strong> {det.origem}</div>
            <div><strong>Habilidade Particular:</strong> {det.particular}</div>
            <div><strong>Bônus Inicial:</strong> {det.bonus.hp ? `+${det.bonus.hp} HP/RP` : ''} {det.bonus.mp ? `+${det.bonus.mp} MP/EP` : ''} {det.bonus.atk ? `+${det.bonus.atk} ATK` : ''} {det.bonus.def ? `+${det.bonus.def} DEF` : ''}</div>
            <div><strong>Idade recomendada:</strong> {det.idade}</div>
            <div><strong>Carga:</strong> {character.raca.especie === 'Ciclope' ? '+5 slots extras' : 'FOR/2 slots'}</div>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
            <strong>Peculiaridade:</strong> {det.peculiaridade}
          </p>
          <div style={{ marginTop: '8px', fontSize: '0.75rem', color: 'var(--warning)', fontWeight: 'bold' }}>
            * Reino, Origem, Altura, Idade e Peso foram sugeridos e preenchidos no seu conceito biográfico automaticamente!
          </div>
        </div>
      )}
    </div>
  );
}
