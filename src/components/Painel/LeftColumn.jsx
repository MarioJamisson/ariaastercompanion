import React from 'react';
import { useCharacter } from '../../context/CharacterContext';
import { periciasPorAtributo, calcularModificador, calcularValorPericia } from '../../utils/rules';

export default function LeftColumn() {
  const { character, updateSection, incrementaSobrevivencia } = useCharacter();

  const handleAttrChange = (attr, val) => {
    let numVal = parseInt(val, 10);
    if (isNaN(numVal)) numVal = 0;
    updateSection('atributosBase', { [attr]: numVal });
  };

  const handleTrainedToggle = (skillName) => {
    updateSection('pericias', { [skillName]: !character.pericias[skillName] });
  };

  const handleExtraNameChange = (attr, val) => {
    updateSection('pericias', { [`${attr}_Extra`]: val });
  };

  const handleExtraTrainedToggle = (attr) => {
    const key = `${attr}_Extra_Treinada`;
    updateSection('pericias', { [key]: !character.pericias[key] });
  };

  const ocultarSobrevivencia = ['Tecnológica', 'Minerion', 'Avejão'].includes(character.raca.macro) || character.raca.especie === 'Morto-vivo';
  const imuneFome = ['Fungy', 'Flora'].includes(character.raca.macro);

  // Velocidade derivada
  const des = character.atributosBase.DES || 10;
  const agl = character.atributosBase.AGL || 10;
  const velDerivada = Math.floor((des + agl) / 2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      {/* Bloco de Atributos e Perícias */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <h3 style={{ marginBottom: '16px', color: 'var(--accent-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
          Atributos & Perícias
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {Object.keys(periciasPorAtributo).map(attr => {
            const val = character.atributosBase[attr] || 10;
            const mod = calcularModificador(val);
            const skills = periciasPorAtributo[attr];

            return (
              <div key={attr} style={{ 
                background: 'rgba(0,0,0,0.2)', 
                borderRadius: '8px', 
                border: '1px solid var(--border-color)', 
                padding: '12px' 
              }}>
                {/* Header do Atributo */}
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  marginBottom: '10px',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  paddingBottom: '6px'
                }}>
                  <div>
                    <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#fff' }}>{attr}</span>
                    <span style={{ marginLeft: '8px', color: mod >= 0 ? 'var(--success)' : 'var(--danger)', fontWeight: '600' }}>
                      ({mod >= 0 ? `+${mod}` : mod})
                    </span>
                  </div>
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => handleAttrChange(attr, e.target.value)}
                    style={{
                      width: '50px',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '4px',
                      color: '#fff',
                      textAlign: 'center',
                      fontWeight: 'bold',
                      padding: '2px'
                    }}
                  />
                </div>

                {/* Lista de Perícias */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {skills.map(skill => {
                    const trained = character.pericias[skill] === true;
                    const finalVal = calcularValorPericia(skill, attr, character);
                    return (
                      <div key={skill} style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        fontSize: '0.85rem'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <input
                            type="checkbox"
                            checked={trained}
                            onChange={() => handleTrainedToggle(skill)}
                            style={{ cursor: 'pointer', accentColor: 'var(--accent-primary)' }}
                          />
                          <span style={{ color: trained ? '#fff' : 'var(--text-muted)' }}>{skill}</span>
                        </div>
                        <span style={{ fontWeight: 'bold', color: finalVal >= 0 ? 'var(--success)' : 'var(--danger)' }}>
                          {finalVal >= 0 ? `+${finalVal}` : finalVal}
                        </span>
                      </div>
                    );
                  })}

                  {/* Perícia Extra */}
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    fontSize: '0.85rem',
                    marginTop: '4px',
                    paddingTop: '4px',
                    borderTop: '1px dashed rgba(255,255,255,0.05)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
                      <input
                        type="checkbox"
                        checked={character.pericias[`${attr}_Extra_Treinada`] === true}
                        onChange={() => handleExtraTrainedToggle(attr)}
                        style={{ cursor: 'pointer', accentColor: 'var(--accent-primary)' }}
                      />
                      <input
                        type="text"
                        placeholder="Perícia Extra..."
                        value={character.pericias[`${attr}_Extra`] || ''}
                        onChange={(e) => handleExtraNameChange(attr, e.target.value)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          borderBottom: '1px solid rgba(255,255,255,0.1)',
                          color: '#fff',
                          fontSize: '0.85rem',
                          width: '80%',
                          outline: 'none',
                          padding: '0 2px'
                        }}
                      />
                    </div>
                    <span style={{ fontWeight: 'bold', color: 'var(--text-muted)' }}>
                      {(() => {
                        const finalVal = calcularValorPericia(`${attr}_Extra`, attr, character);
                        return finalVal >= 0 ? `+${finalVal}` : finalVal;
                      })()}
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Velocidade */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h4 style={{ color: '#fff' }}>Velocidade</h4>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>(DES+AGL)/2 =</span>
            <input
              type="text"
              className="input-field"
              value={character.conceito.velocidadeManual !== undefined ? character.conceito.velocidadeManual : velDerivada}
              onChange={(e) => updateSection('conceito', { velocidadeManual: e.target.value })}
              style={{
                width: '60px',
                textAlign: 'center',
                padding: '4px',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            />
          </div>
        </div>
      </div>

      {/* Sobrevivência (Cansaço, Fome, Sede) */}
      {!ocultarSobrevivencia ? (
        <div className="glass-panel" style={{ padding: '16px' }}>
          <h3 style={{ marginBottom: '16px', color: 'var(--accent-secondary)' }}>Sobrevivência</h3>
          
          {['Cansaço', 'Fome', 'Sede'].map(barra => {
            const key = barra.toLowerCase();
            const valor = character.sobrevivencia[key] || 0;
            const isFomeFungy = imuneFome && key === 'fome';
            
            return (
              <div key={barra} style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.9rem' }}>
                  <span style={{ fontWeight: '500' }}>{barra}</span>
                  <span style={{ color: valor > 6 ? 'var(--danger)' : valor > 3 ? 'var(--warning)' : 'var(--text-muted)' }}>
                    {valor}/10 {isFomeFungy && '(Imune)'}
                  </span>
                </div>
                
                {/* Barrinha preenchível */}
                <div style={{ display: 'flex', gap: '2px', marginBottom: '8px' }}>
                  {Array.from({ length: 10 }).map((_, i) => {
                    const active = i < valor;
                    let color = 'var(--accent-primary)';
                    if (valor > 6) color = 'var(--danger)';
                    else if (valor > 3) color = 'var(--warning)';

                    return (
                      <div key={i} style={{
                        height: '6px',
                        flex: 1,
                        background: active ? color : 'rgba(255,255,255,0.05)',
                        borderRadius: '1px'
                      }} />
                    );
                  })}
                </div>

                {/* Botões de controle */}
                <div style={{ display: 'flex', gap: '4px' }}>
                  <button 
                    className="btn btn-secondary" 
                    style={{ flex: 1, padding: '2px', fontSize: '0.8rem' }}
                    onClick={() => incrementaSobrevivencia(key, -1)}
                    disabled={isFomeFungy}
                  >-</button>
                  <button 
                    className="btn btn-secondary" 
                    style={{ flex: 1, padding: '2px', fontSize: '0.8rem' }}
                    onClick={() => incrementaSobrevivencia(key, 1)}
                    disabled={isFomeFungy}
                  >+</button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: '16px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Sistemas Orgânicos Desativados.<br/>
            Esta espécie não possui Fome/Sede/Cansaço.
          </p>
        </div>
      )}

      {/* Título & Condições */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <div className="input-group" style={{ marginBottom: '0px' }}>
          <label className="input-label" htmlFor="titulo-panel">Título Oficial</label>
          <input
            id="titulo-panel"
            className="input-field"
            type="text"
            placeholder="Nenhum título"
            value={character.conceito.titulo || ''}
            onChange={(e) => updateSection('conceito', { titulo: e.target.value })}
            style={{ fontSize: '0.9rem', padding: '8px' }}
          />
        </div>
      </div>

    </div>
  );
}
