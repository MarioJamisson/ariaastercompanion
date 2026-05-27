import React from 'react';
import { useCharacter } from '../../context/CharacterContext';
import { periciasPorAtributo, talentosOficiais, defeitosOficiais } from '../../utils/rules';

export default function Step5Customizacao() {
  const { character, updateSection } = useCharacter();

  const toggleTalento = (id) => {
    const isSelected = character.customizacao.talentos.includes(id);
    if (isSelected) {
      updateSection('customizacao', { talentos: character.customizacao.talentos.filter(t => t !== id) });
    } else if (character.customizacao.talentos.length < 3) {
      updateSection('customizacao', { talentos: [...character.customizacao.talentos, id] });
    }
  };

  const toggleDefeito = (id) => {
    const isSelected = character.customizacao.defeitos.includes(id);
    if (isSelected) {
      updateSection('customizacao', { defeitos: character.customizacao.defeitos.filter(d => d !== id) });
    } else if (character.customizacao.defeitos.length < 3) {
      updateSection('customizacao', { defeitos: [...character.customizacao.defeitos, id] });
    }
  };

  const todasPericiasLista = Object.values(periciasPorAtributo).flat();
  const totalPericiasTreinadas = todasPericiasLista.filter(p => character.pericias[p] === true).length;
  
  const isQuimera = character.raca.especie === 'Quimera';
  const maxPericias = isQuimera ? 13 : 10;

  const togglePericia = (nomePericia) => {
    const isSelected = character.pericias[nomePericia] === true;
    if (isSelected) {
      updateSection('pericias', { [nomePericia]: false });
    } else if (totalPericiasTreinadas < maxPericias) {
      updateSection('pericias', { [nomePericia]: true });
    }
  };

  return (
    <div className="wizard-step animation-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Talentos e Defeitos */}
      <div>
        <h3 style={{ marginBottom: '8px', color: 'var(--accent-primary)' }}>5. Customização e Perícias</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
          Escolha exatamente 3 Talentos, 3 Defeitos e treine {maxPericias} Perícias Iniciais (Regra Oficial).
        </p>

        <div className="grid-2">
          
          {/* Talentos */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <h4 style={{ color: 'var(--success)', fontFamily: 'var(--font-title)' }}>Talentos</h4>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{character.customizacao.talentos.length} / 3</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '350px', overflowY: 'auto', paddingRight: '4px' }}>
              {talentosOficiais.map(t => {
                const meetsReq = t.check ? t.check(character) : true;
                const isSelected = character.customizacao.talentos.includes(t.id);
                
                return (
                  <div 
                    key={t.id} 
                    onClick={() => meetsReq && toggleTalento(t.id)} 
                    style={{
                      padding: '10px',
                      background: isSelected ? 'rgba(16, 185, 129, 0.15)' : 'rgba(0,0,0,0.3)',
                      border: isSelected ? '1px solid var(--success)' : '1px solid var(--border-color)',
                      borderRadius: '6px',
                      cursor: meetsReq ? 'pointer' : 'not-allowed',
                      opacity: meetsReq ? 1 : 0.4,
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{ fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span>{t.id}</span>
                      {isSelected && <span style={{ color: 'var(--success)' }}>✓</span>}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>{t.desc}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--warning)', marginTop: '2px' }}><strong>Requisito:</strong> {t.reqLabel}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Defeitos */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <h4 style={{ color: 'var(--danger)', fontFamily: 'var(--font-title)' }}>Defeitos</h4>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{character.customizacao.defeitos.length} / 3</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '350px', overflowY: 'auto', paddingRight: '4px' }}>
              {defeitosOficiais.map(d => {
                const meetsReq = d.check ? d.check(character) : true;
                const isSelected = character.customizacao.defeitos.includes(d.id);
                
                return (
                  <div 
                    key={d.id} 
                    onClick={() => meetsReq && toggleDefeito(d.id)} 
                    style={{
                      padding: '10px',
                      background: isSelected ? 'rgba(218, 44, 44, 0.15)' : 'rgba(0,0,0,0.3)',
                      border: isSelected ? '1px solid var(--danger)' : '1px solid var(--border-color)',
                      borderRadius: '6px',
                      cursor: meetsReq ? 'pointer' : 'not-allowed',
                      opacity: meetsReq ? 1 : 0.4,
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{ fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span>{d.id}</span>
                      {isSelected && <span style={{ color: 'var(--danger)' }}>✓</span>}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>{d.desc}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--warning)', marginTop: '2px' }}><strong>Requisito:</strong> {d.reqLabel}</div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* Perícias */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
          <h4 style={{ color: 'var(--accent-secondary)', fontFamily: 'var(--font-title)' }}>Seleção de Perícias Iniciais</h4>
          <span style={{ fontSize: '0.85rem', color: totalPericiasTreinadas === maxPericias ? 'var(--success)' : 'var(--warning)' }}>
            Treinadas: {totalPericiasTreinadas} / {maxPericias} {isQuimera && '(Bônus Quimera)'}
          </span>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
          gap: '12px',
          maxHeight: '280px',
          overflowY: 'auto',
          padding: '8px',
          background: 'rgba(0,0,0,0.4)',
          borderRadius: '8px',
          border: '1px solid var(--border-color)'
        }}>
          {todasPericiasLista.map(pericia => {
            const isSelected = character.pericias[pericia] === true;
            return (
              <div 
                key={pericia} 
                onClick={() => togglePericia(pericia)}
                style={{
                  padding: '10px 14px',
                  background: isSelected ? 'rgba(218, 44, 44, 0.15)' : 'rgba(255,255,255,0.02)',
                  border: isSelected ? '1px solid var(--accent-primary)' : '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  userSelect: 'none',
                  transition: 'all 0.15s ease'
                }}
              >
                <span style={{ color: isSelected ? '#fff' : 'var(--text-muted)' }}>{pericia}</span>
                <input 
                  type="checkbox" 
                  checked={isSelected}
                  readOnly 
                  style={{ accentColor: 'var(--accent-primary)', pointerEvents: 'none' }}
                />
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
