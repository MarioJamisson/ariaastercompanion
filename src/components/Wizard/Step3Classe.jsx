import React from 'react';
import { useCharacter } from '../../context/CharacterContext';
import { classesOficiais, subclassesOficiais, guildasOficiais } from '../../utils/rules';

export default function Step3Classe() {
  const { character, updateSection } = useCharacter();

  const handleClassChange = (e) => {
    const nomeCls = e.target.value;
    updateSection('classe', { nome: nomeCls, estirpe: '' });
  };

  const handleEstirpeChange = (e) => {
    updateSection('classe', { estirpe: e.target.value });
  };

  const handleSubclassChange = (e) => {
    const subName = e.target.value;
    // Reseta o estado do bônus de 1D20 se trocar de classe
    updateSection('customizacao', {
      subclasseBonusRolado: false,
      subclasseBonusPontos: 0
    });
    updateSection('conceito', { subclasse: subName });
  };

  const handleGuildaChange = (e) => {
    updateSection('conceito', { guilda: e.target.value });
  };

  const classData = classesOficiais[character.classe.nome];
  const subData = subclassesOficiais[character.conceito.subclasse];
  const guildaData = guildasOficiais[character.conceito.guilda];

  return (
    <div className="wizard-step animation-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h3 style={{ color: 'var(--accent-primary)' }}>3. Classe, Estirpe, Subclasse e Guilda</h3>
      <p style={{ color: 'var(--text-muted)' }}>
        Defina o seu papel na sociedade, seu treinamento, guilda e filiação mística ou marcial.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        
        {/* Escolha da Classe */}
        <div className="input-group">
          <label className="input-label" htmlFor="classeSel">Classe Oficial (23 Opções)</label>
          <select
            id="classeSel"
            className="select-field"
            value={character.classe.nome}
            onChange={handleClassChange}
          >
            <option value="">Selecione uma Classe...</option>
            {Object.keys(classesOficiais).map(cls => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </select>
        </div>

        {/* Escolha da Estirpe */}
        <div className="input-group">
          <label className="input-label" htmlFor="estirpeSel">Estirpe / Linhagem</label>
          <select
            id="estirpeSel"
            className="select-field"
            value={character.classe.estirpe}
            onChange={handleEstirpeChange}
            disabled={!character.classe.nome}
          >
            <option value="">Selecione a Estirpe...</option>
            {classData && classData.estirpes.map(est => (
              <option key={est.nome} value={est.nome}>{est.nome}</option>
            ))}
          </select>
        </div>

        {/* Escolha da Subclasse */}
        <div className="input-group">
          <label className="input-label" htmlFor="subSel">Subclasse (9 Opções)</label>
          <select
            id="subSel"
            className="select-field"
            value={character.conceito.subclasse}
            onChange={handleSubclassChange}
          >
            <option value="">Selecione uma Subclasse...</option>
            {Object.keys(subclassesOficiais).map(sub => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>

        {/* Escolha da Guilda */}
        <div className="input-group">
          <label className="input-label" htmlFor="guildaSel">Guilda (8 Opções)</label>
          <select
            id="guildaSel"
            className="select-field"
            value={character.conceito.guilda}
            onChange={handleGuildaChange}
          >
            <option value="">Selecione uma Guilda...</option>
            {Object.keys(guildasOficiais).map(guild => (
              <option key={guild} value={guild}>{guild}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Caixa Informativa de Classe & Estirpe */}
      {classData && (
        <div style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <h4 style={{ color: 'var(--accent-secondary)', fontSize: '0.95rem', marginBottom: '8px', fontFamily: 'var(--font-title)' }}>
            Detalhes de Classe: {character.classe.nome}
          </h4>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div><strong>Habilidades Iniciais:</strong> {classData.habilidades}</div>
            <div><strong>Equipamentos Iniciais:</strong> {classData.equipamento}</div>
            <div>
              <strong>Categorias Permitidas:</strong>{' '}
              Arma: <span style={{ color: 'var(--accent-primary)' }}>{classData.categorias.arma}</span> |{' '}
              Armadura: <span style={{ color: 'var(--accent-primary)' }}>{classData.categorias.armadura}</span> |{' '}
              Escudo: <span style={{ color: 'var(--accent-primary)' }}>{classData.categorias.escudo}</span> |{' '}
              Armadilha: <span style={{ color: 'var(--accent-primary)' }}>{classData.categorias.armadilha}</span>
            </div>
            {character.classe.estirpe && (
              <div style={{ marginTop: '8px', borderTop: '1px dashed rgba(255,255,255,0.05)', paddingTop: '8px' }}>
                <strong>Estirpe {character.classe.estirpe}:</strong>{' '}
                {classData.estirpes.find(e => e.nome === character.classe.estirpe)?.desc}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Detalhes de Subclasse & Guilda */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        
        {subData && (
          <div style={{ padding: '12px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '0.85rem' }}>
            <h5 style={{ color: '#fff', marginBottom: '4px', fontFamily: 'var(--font-title)' }}>Subclasse: {character.conceito.subclasse}</h5>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>{subData.desc}</p>
            <div><strong>Resistência:</strong> {subData.resistencias}</div>
            <div><strong>Fraqueza:</strong> {subData.fraquezas}</div>
            <div style={{ color: 'var(--warning)', marginTop: '4px' }}>
              <strong>Bônus de Atributos:</strong>{' '}
              {Object.keys(subData.atributos).map(k => `${k} +${subData.atributos[k]}`).join(', ')}
            </div>
            {subData.deidadeObrigatoria && (
              <div style={{ color: 'var(--danger)', fontWeight: 'bold', marginTop: '4px' }}>
                ⚠️ A deidade do personagem é obrigatória! Digite-a no Passo 1.
              </div>
            )}
            {subData.extraAttrRoll && (
              <div style={{ color: 'var(--success)', fontWeight: 'bold', marginTop: '4px' }}>
                🎲 Ganha +1D20 de atributos extras para distribuir no Passo 4!
              </div>
            )}
          </div>
        )}

        {guildaData && (
          <div style={{ padding: '12px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '0.85rem' }}>
            <h5 style={{ color: '#fff', marginBottom: '4px', fontFamily: 'var(--font-title)' }}>Guilda: {character.conceito.guilda}</h5>
            <p style={{ color: 'var(--text-muted)', marginBottom: '8px' }}><strong>Função:</strong> {guildaData.funcao}</p>
            <div><strong>Especialização:</strong> {guildaData.especializacao}</div>
            <div style={{ color: 'var(--success)', fontWeight: 'bold', marginTop: '4px' }}>
              🎁 Bônus Inicial: {guildaData.label} (aplicado na conclusão).
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
