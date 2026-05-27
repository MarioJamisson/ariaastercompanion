import React, { useState } from 'react';
import { useCharacter } from '../../context/CharacterContext';
import { calcularModificador, subclassesOficiais } from '../../utils/rules';

export default function Step4Atributos() {
  const { character, updateSection } = useCharacter();
  const [creationMode, setCreationMode] = useState('rolled'); // rolled, free
  const [redistributablePoints, setRedistributablePoints] = useState(0);

  const attrList = [
    { id: 'FOR', name: 'Força' },
    { id: 'DES', name: 'Destreza' },
    { id: 'CON', name: 'Constituição' },
    { id: 'INT', name: 'Inteligência' },
    { id: 'SAB', name: 'Sabedoria' },
    { id: 'CAR', name: 'Carisma' },
    { id: 'AGL', name: 'Agilidade' },
    { id: 'ESP', name: 'Espírito' }
  ];

  const subclassKey = character.conceito.subclasse;
  const subData = subclassesOficiais[subclassKey];
  const hasExtraRoll = ['Combatente', 'Escória', 'Construtor', 'Rastreador', 'Inventor'].includes(subclassKey);

  // Modificadores de Subclasse
  const getSubclassAttrBonus = (attr) => {
    if (subData && subData.atributos && subData.atributos[attr]) {
      return subData.atributos[attr];
    }
    return 0;
  };

  // Rolagem de Dados Iniciais (1D20+1 para cada)
  const rolarAtributosIniciais = () => {
    let novosAtributos = {};
    let pontosExcedentes = 0;

    attrList.forEach(attr => {
      // 1D20 + 1
      let valor = Math.floor(Math.random() * 20) + 1 + 1;
      if (valor > 30) {
        pontosExcedentes += (valor - 30);
        valor = 30;
      }
      novosAtributos[attr.id] = valor;
    });

    updateSection('atributosBase', novosAtributos);
    setRedistributablePoints(pontosExcedentes);
  };

  // Rolagem de Dado Extra de Subclasse (1D20)
  const rolarDadoExtraSubclasse = () => {
    const valor = Math.floor(Math.random() * 20) + 1;
    updateSection('customizacao', {
      subclasseBonusRolado: true,
      subclasseBonusPontos: valor
    });
  };

  const handleIncrement = (attr) => {
    const subBonus = getSubclassAttrBonus(attr);
    const atual = character.atributosBase[attr] || 10;
    
    if (atual + subBonus < 30) {
      if (character.customizacao.subclasseBonusPontos > 0) {
        updateSection('atributosBase', { [attr]: atual + 1 });
        updateSection('customizacao', { 
          subclasseBonusPontos: character.customizacao.subclasseBonusPontos - 1 
        });
      } else if (redistributablePoints > 0) {
        updateSection('atributosBase', { [attr]: atual + 1 });
        setRedistributablePoints(prev => prev - 1);
      } else if (creationMode === 'free') {
        updateSection('atributosBase', { [attr]: atual + 1 });
      }
    }
  };

  const handleDecrement = (attr) => {
    const atual = character.atributosBase[attr] || 10;
    
    if (atual > 1) {
      if (character.customizacao.subclasseBonusRolado && character.customizacao.subclasseBonusPontos >= 0) {
        updateSection('atributosBase', { [attr]: atual - 1 });
        updateSection('customizacao', { 
          subclasseBonusPontos: character.customizacao.subclasseBonusPontos + 1 
        });
      } else if (creationMode === 'free') {
        updateSection('atributosBase', { [attr]: atual - 1 });
      } else {
        // Modo rolado sem pontos extras
        updateSection('atributosBase', { [attr]: atual - 1 });
        setRedistributablePoints(prev => prev + 1);
      }
    }
  };

  return (
    <div className="wizard-step animation-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ color: 'var(--accent-primary)' }}>4. Distribuição de Atributos</h3>
          <p style={{ color: 'var(--text-muted)' }}>
            Gere seus atributos rolando dados (1D20+1) ou use a criação livre. O limite máximo é 30.
          </p>
        </div>

        {/* Chave do Modo de Criação */}
        <div style={{ display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.4)', padding: '4px', borderRadius: '6px' }}>
          <button 
            className="btn" 
            style={{ padding: '6px 12px', fontSize: '0.8rem', background: creationMode === 'rolled' ? 'var(--accent-primary)' : 'transparent' }}
            onClick={() => setCreationMode('rolled')}
          >
            Rolado
          </button>
          <button 
            className="btn" 
            style={{ padding: '6px 12px', fontSize: '0.8rem', background: creationMode === 'free' ? 'var(--accent-primary)' : 'transparent' }}
            onClick={() => setCreationMode('free')}
          >
            Livre
          </button>
        </div>
      </div>

      {/* Controles de Rolagem */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {creationMode === 'rolled' && (
          <button className="btn btn-primary" onClick={rolarAtributosIniciais}>
            🎲 Rolar Atributos (1D20+1)
          </button>
        )}

        {hasExtraRoll && !character.customizacao.subclasseBonusRolado && (
          <button className="btn btn-secondary" style={{ borderColor: 'var(--success)', color: 'var(--success)' }} onClick={rolado => rolarDadoExtraSubclasse()}>
            ✨ Rolar 1D20 Extra da Subclasse
          </button>
        )}
      </div>

      {/* Pools de Pontos Disponíveis */}
      <div style={{ display: 'flex', gap: '16px' }}>
        {redistributablePoints > 0 && (
          <div style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid var(--warning)', padding: '12px', borderRadius: '8px', flex: 1, textAlign: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--warning)', fontWeight: 'bold' }}>Pontos Excedentes (&gt;30):</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>{redistributablePoints}</div>
          </div>
        )}

        {character.customizacao.subclasseBonusPontos > 0 && (
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--success)', padding: '12px', borderRadius: '8px', flex: 1, textAlign: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 'bold' }}>Pontos de Subclasse Extras:</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>{character.customizacao.subclasseBonusPontos}</div>
          </div>
        )}
      </div>

      {/* Tabela de Atributos */}
      <div className="grid-2">
        {attrList.map(attr => {
          const baseVal = character.atributosBase[attr.id] || 10;
          const subBonus = getSubclassAttrBonus(attr.id);
          const totalVal = baseVal + subBonus;
          const mod = calcularModificador(totalVal);
          
          return (
            <div key={attr.id} style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(0,0,0,0.2)',
              padding: '12px 16px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{attr.id}</span>
                  {subBonus > 0 && (
                    <span style={{ fontSize: '0.75rem', background: 'rgba(245, 158, 11, 0.2)', color: 'var(--warning)', padding: '2px 6px', borderRadius: '4px' }}>
                      +{subBonus} {character.conceito.subclasse}
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{attr.name}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                
                {/* Modificador */}
                <div style={{ textAlign: 'center', minWidth: '40px' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>MOD</div>
                  <div style={{ fontWeight: 'bold', color: mod >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                    {mod >= 0 ? `+${mod}` : mod}
                  </div>
                </div>

                {/* Valor Total */}
                <div style={{ textAlign: 'center', minWidth: '40px' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>TOTAL</div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: totalVal >= 30 ? 'var(--danger)' : '#fff' }}>
                    {totalVal}
                  </div>
                </div>

                {/* Controles */}
                <div style={{ display: 'flex', gap: '4px', background: 'rgba(0,0,0,0.4)', padding: '2px', borderRadius: '4px' }}>
                  <button 
                    onClick={() => handleDecrement(attr.id)}
                    style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: '4px 8px', fontWeight: 'bold' }}
                  >-</button>
                  <button 
                    onClick={() => handleIncrement(attr.id)}
                    disabled={creationMode !== 'free' && redistributablePoints === 0 && character.customizacao.subclasseBonusPontos === 0}
                    style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: '4px 8px', fontWeight: 'bold' }}
                  >+</button>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
