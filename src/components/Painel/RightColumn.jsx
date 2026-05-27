import React from 'react';
import { useCharacter } from '../../context/CharacterContext';
import { 
  calcularAtributosDerivados, 
  obterBonusDeRaca, 
  obterRanksPorNivel, 
  especiesDetalhes, 
  guildasOficiais, 
  subclassesOficiais 
} from '../../utils/rules';

export default function RightColumn() {
  const { character, updateSection } = useCharacter();
  const { conceito, raca, classe, rankings, status, equipamentos, detalhes } = character;

  const isTecnologica = raca.macro === 'Tecnológica' || raca.macro === 'Minerion';
  const derived = calcularAtributosDerivados(character.atributosBase);
  const racaBonus = obterBonusDeRaca(raca.macro, raca.especie);

  const ranks = obterRanksPorNivel(status.nivel || 1);
  const espBonus = (especiesDetalhes[raca.especie] || {}).bonus || { hp: 0, mp: 0, atk: 0, def: 0 };
  const guildBonus = (guildasOficiais[conceito.guilda] || {}).bonus || { hp: 0, mp: 0, atk: 0, def: 0 };
  const subBonusDef = (subclassesOficiais[conceito.subclasse] || {}).bonusDef || 0;

  const hpBase = status.hp.baseRoll !== undefined ? status.hp.baseRoll : Math.max(1, (status.hp.total || 0) - espBonus.hp - guildBonus.hp - ranks.guilda.bonusHp);
  const mpBase = status.mp.baseRoll !== undefined ? status.mp.baseRoll : Math.max(1, (status.mp.total || 0) - espBonus.mp - guildBonus.mp - ranks.magia.bonusMp);
  const atkBase = status.atk.baseRoll !== undefined ? status.atk.baseRoll : Math.max(1, (status.atk.total || 0) - espBonus.atk - guildBonus.atk - ranks.ameaca.bonusAtk);
  const defBase = status.def.baseRoll !== undefined ? status.def.baseRoll : Math.max(1, (status.def.total || 0) - espBonus.def - guildBonus.def - ranks.combate.bonusDef - subBonusDef);

  const hpExtra = status.hp.extra || 0;
  const mpExtra = status.mp.extra || 0;
  const atkExtra = status.atk.extra || 0;
  const defExtra = status.def.extra || 0;

  const finalHpTotal = hpBase + espBonus.hp + guildBonus.hp + ranks.guilda.bonusHp + hpExtra;
  const finalMpTotal = mpBase + espBonus.mp + guildBonus.mp + ranks.magia.bonusMp + mpExtra;
  const finalAtkTotal = atkBase + espBonus.atk + guildBonus.atk + ranks.ameaca.bonusAtk + atkExtra;
  const finalDefTotal = defBase + espBonus.def + guildBonus.def + ranks.combate.bonusDef + subBonusDef + defExtra;

  const forcaVal = character.atributosBase.FOR || 10;
  const maxSlots = Math.floor(forcaVal / 2) + (raca.especie === 'Ciclope' ? 5 : 0);
  const itemSlots = [...equipamentos.itens];
  if (itemSlots.length < maxSlots) {
    while (itemSlots.length < maxSlots) {
      itemSlots.push({ nome: '', quantidade: '', rp: '', descricao: '' });
    }
  } else if (itemSlots.length > maxSlots) {
    itemSlots.splice(maxSlots);
  }

  const handleBioChange = (campo, valor) => {
    updateSection('conceito', { [campo]: valor });
  };

  const handleRankingChange = (ranking, valor) => {
    updateSection('rankings', { [ranking]: valor });
  };

  const handleStatusChange = (pool, campo, valor) => {
    let numVal = parseInt(valor, 10);
    if (isNaN(numVal)) numVal = 0;
    
    const poolData = status[pool];
    let newExtra = poolData.extra || 0;
    let newAtual = poolData.atual || 0;
    
    if (campo === 'extra') {
      newExtra = numVal;
    } else if (campo === 'atual') {
      newAtual = numVal;
    }

    let poolBase = 0;
    let poolEsp = 0;
    let poolGuild = 0;
    let poolRank = 0;
    let poolSub = 0;

    if (pool === 'hp') {
      poolBase = hpBase;
      poolEsp = espBonus.hp;
      poolGuild = guildBonus.hp;
      poolRank = ranks.guilda.bonusHp;
    } else if (pool === 'mp') {
      poolBase = mpBase;
      poolEsp = espBonus.mp;
      poolGuild = guildBonus.mp;
      poolRank = ranks.magia.bonusMp;
    } else if (pool === 'atk') {
      poolBase = atkBase;
      poolEsp = espBonus.atk;
      poolGuild = guildBonus.atk;
      poolRank = ranks.ameaca.bonusAtk;
    } else if (pool === 'def') {
      poolBase = defBase;
      poolEsp = espBonus.def;
      poolGuild = guildBonus.def;
      poolRank = ranks.combate.bonusDef;
      poolSub = subBonusDef;
    }

    const newTotal = poolBase + poolEsp + poolGuild + poolRank + poolSub + newExtra;
    
    if (newAtual > newTotal) {
      newAtual = newTotal;
    }
    if (newAtual < 0) {
      newAtual = 0;
    }

    updateSection('status', {
      [pool]: {
        ...poolData,
        atual: newAtual,
        extra: newExtra,
        total: newTotal
      }
    });
  };

  const handleStatusVal = (campo, valor) => {
    let numVal = parseInt(valor, 10);
    if (isNaN(numVal)) numVal = 0;
    
    if (campo === 'nivel') {
      const newRanks = obterRanksPorNivel(numVal);
      
      const newHpTotal = hpBase + espBonus.hp + guildBonus.hp + newRanks.guilda.bonusHp + hpExtra;
      const newMpTotal = mpBase + espBonus.mp + guildBonus.mp + newRanks.magia.bonusMp + mpExtra;
      const newAtkTotal = atkBase + espBonus.atk + guildBonus.atk + newRanks.ameaca.bonusAtk + atkExtra;
      const newDefTotal = defBase + espBonus.def + guildBonus.def + newRanks.combate.bonusDef + subBonusDef + defExtra;

      const newHpAtual = Math.min(status.hp.atual || 0, newHpTotal);
      const newMpAtual = Math.min(status.mp.atual || 0, newMpTotal);

      updateSection('status', {
        nivel: numVal,
        nivelMagia: newRanks.magia.maxMagicLvl,
        hp: { ...status.hp, total: newHpTotal, atual: newHpAtual },
        mp: { ...status.mp, total: newMpTotal, atual: newMpAtual },
        atk: { ...status.atk, total: newAtkTotal },
        def: { ...status.def, total: newDefTotal }
      });
    } else {
      updateSection('status', { [campo]: numVal });
    }
  };

  const handleEquipamentoChange = (tabela, index, campo, valor) => {
    const novaTabela = [...equipamentos[tabela]];
    while (novaTabela.length <= index) {
      novaTabela.push({ nome: '', quantidade: '', rp: '', descricao: '' });
    }
    novaTabela[index] = { ...novaTabela[index], [campo]: valor };
    updateSection('equipamentos', { [tabela]: novaTabela });
  };

  const handleEscudoChange = (campo, valor) => {
    updateSection('equipamentos', {
      escudo: { ...equipamentos.escudo, [campo]: valor }
    });
  };

  const handleMoedaChange = (moeda, valor) => {
    updateSection('equipamentos', {
      moedas: { ...equipamentos.moedas, [moeda]: valor }
    });
  };

  const handleDetalheChange = (tabela, index, valor) => {
    const novaLista = [...detalhes[tabela]];
    novaLista[index] = valor;
    updateSection('detalhes', { [tabela]: novaLista });
  };

  const hpLabel = isTecnologica ? 'RP' : 'HP';
  const mpLabel = isTecnologica ? 'EP' : 'MP';

  const displayRankings = [
    { label: 'Combate', val: ranks.combate.nome, readOnly: true },
    { label: 'Ameaça', val: ranks.ameaca.nome, readOnly: true },
    { label: 'Guilda', val: ranks.guilda.nome, readOnly: true },
    { label: 'Magia', val: ranks.magia.nome, readOnly: true },
    { label: 'Cat. EQPs', key: 'categoriaEqps' },
    { label: 'Arma', key: 'arma' },
    { label: 'Armadura', key: 'armadura' },
    { label: 'Escudo', key: 'escudo' },
    { label: 'Armadilha', key: 'armadilha' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Dados Principais & Rankings */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '20px' }}>
          
          {/* Tabela de Biografia */}
          <div>
            <h4 style={{ marginBottom: '12px', color: 'var(--accent-primary)' }}>Biografia</h4>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: '10px',
              background: 'rgba(0,0,0,0.15)',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)'
            }}>
              {[
                { label: 'Jogador', key: 'jogador' },
                { label: 'Personagem', key: 'nome' },
                { label: 'Raça', val: raca.macro, readOnly: true },
                { label: 'Espécie', val: raca.especie, readOnly: true },
                { label: 'Classe(s)', val: classe.nome, readOnly: true },
                { label: 'Estirpe', val: classe.estirpe, readOnly: true },
                { label: 'Subclasse(s)', key: 'subclasse' },
                { label: 'Reino', key: 'reino' },
                { label: 'Idade', key: 'idade' },
                { label: 'Altura', key: 'altura' },
                { label: 'Peso', key: 'peso' },
                { label: 'Sexo*', key: 'sexo' },
                { label: 'Deidade', key: 'deidade' },
                { label: 'Bênção', key: 'bencao' },
                { label: 'Afinidade Mág.', key: 'afinidadeMagica' },
                { label: 'Atrib. Mágicos', key: 'atributosMagicos' },
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'bold' }}>{item.label}</span>
                  {item.readOnly ? (
                    <div style={{ 
                      fontSize: '0.9rem', 
                      color: '#fff', 
                      background: 'rgba(255,255,255,0.05)', 
                      padding: '4px 8px',
                      borderRadius: '4px',
                      minHeight: '26px'
                    }}>
                      {item.val || '-'}
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={conceito[item.key] || ''}
                      onChange={(e) => handleBioChange(item.key, e.target.value)}
                      style={{
                        background: 'rgba(0,0,0,0.3)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        color: '#fff',
                        fontSize: '0.9rem',
                        padding: '4px 8px',
                        outline: 'none'
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Tabela de Rankings */}
          <div>
            <h4 style={{ marginBottom: '12px', color: 'var(--accent-secondary)' }}>Rankings</h4>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: '10px',
              background: 'rgba(0,0,0,0.15)',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)'
            }}>
              {displayRankings.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'bold' }}>{item.label}</span>
                  {item.readOnly ? (
                    <div style={{ 
                      fontSize: '0.9rem', 
                      color: 'var(--accent-secondary)', 
                      background: 'rgba(255,255,255,0.03)', 
                      padding: '4px 8px',
                      borderRadius: '4px',
                      minHeight: '26px',
                      border: '1px dashed rgba(218, 44, 44, 0.15)',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center'
                    }}>
                      {item.val || '-'}
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={rankings[item.key] !== undefined ? rankings[item.key] : ''}
                      onChange={(e) => handleRankingChange(item.key, e.target.value)}
                      style={{
                        background: 'rgba(0,0,0,0.3)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        color: '#fff',
                        fontSize: '0.9rem',
                        padding: '4px 8px',
                        outline: 'none'
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Poços de Combate (HP/RP, MP/EP, ATK, DEF) */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <h4 style={{ marginBottom: '16px', color: 'var(--accent-primary)' }}>Status de Combate</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {[
            { label: `${hpLabel}/RP`, key: 'hp', color: 'rgba(239, 68, 68, 0.15)', borderColor: 'rgba(239, 68, 68, 0.4)' },
            { label: `${mpLabel}/EP`, key: 'mp', color: 'rgba(59, 130, 246, 0.15)', borderColor: 'rgba(59, 130, 246, 0.4)' },
            { label: 'ATK', key: 'atk', color: 'rgba(245, 158, 11, 0.15)', borderColor: 'rgba(245, 158, 11, 0.4)' },
            { label: 'DEF', key: 'def', color: 'rgba(16, 185, 129, 0.15)', borderColor: 'rgba(16, 185, 129, 0.4)' }
          ].map(pool => {
            const data = status[pool.key] || { total: 0, atual: 0, extra: 0 };
            let displayTotal = 0;
            if (pool.key === 'hp') displayTotal = finalHpTotal;
            else if (pool.key === 'mp') displayTotal = finalMpTotal;
            else if (pool.key === 'atk') displayTotal = finalAtkTotal;
            else if (pool.key === 'def') displayTotal = finalDefTotal;

            return (
              <div key={pool.key} style={{ 
                background: pool.color, 
                border: `1px solid ${pool.borderColor}`, 
                borderRadius: '12px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#fff' }}>{pool.label}</span>
                
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {/* Campo Total - Apenas Leitura */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Total:</span>
                    <span style={{ fontWeight: 'bold', color: '#fff', fontSize: '0.9rem', marginRight: '6px' }}>{displayTotal}</span>
                  </div>

                  {/* Campos Editáveis: Atual e Extra */}
                  {['atual', 'extra'].map(field => (
                    <div key={field} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                      <span style={{ color: 'var(--text-muted)', textTransform: 'capitalize' }}>{field}:</span>
                      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                        <button 
                          onClick={() => handleStatusChange(pool.key, field, (data[field] || 0) - 1)}
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: 'none',
                            color: '#fff',
                            width: '18px',
                            height: '18px',
                            borderRadius: '3px',
                            cursor: 'pointer',
                            fontSize: '0.7rem'
                          }}
                        >-</button>
                        <input
                          type="number"
                          value={data[field] !== undefined ? data[field] : 0}
                          onChange={(e) => handleStatusChange(pool.key, field, e.target.value)}
                          style={{
                            width: '35px',
                            background: 'transparent',
                            border: 'none',
                            color: '#fff',
                            textAlign: 'center',
                            fontWeight: 'bold',
                            fontSize: '0.85rem'
                          }}
                        />
                        <button 
                          onClick={() => handleStatusChange(pool.key, field, (data[field] || 0) + 1)}
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: 'none',
                            color: '#fff',
                            width: '18px',
                            height: '18px',
                            borderRadius: '3px',
                            cursor: 'pointer',
                            fontSize: '0.7rem'
                          }}
                        >+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Nível, Magia, XP e Atributos Derivados */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', alignItems: 'center' }}>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <div className="input-group" style={{ marginBottom: 0, flex: 1 }}>
              <label className="input-label">Nível</label>
              <input
                type="number"
                className="input-field"
                value={status.nivel !== undefined ? status.nivel : 1}
                onChange={(e) => handleStatusVal('nivel', e.target.value)}
                style={{ padding: '6px', textAlign: 'center' }}
              />
            </div>
            <div className="input-group" style={{ marginBottom: 0, flex: 1 }}>
              <label className="input-label">Lv Magia ✦</label>
              <input
                type="text"
                className="input-field"
                value={ranks.magia.maxMagicLvl}
                readOnly
                style={{ 
                  padding: '6px', 
                  textAlign: 'center',
                  background: 'rgba(255,255,255,0.05)',
                  cursor: 'not-allowed',
                  color: 'var(--accent-secondary)',
                  fontWeight: 'bold'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div className="input-group" style={{ marginBottom: 0, flex: 1 }}>
              <label className="input-label">XP Total</label>
              <input
                type="number"
                className="input-field"
                value={status.xpTotal !== undefined ? status.xpTotal : 0}
                onChange={(e) => handleStatusVal('xpTotal', e.target.value)}
                style={{ padding: '6px', textAlign: 'center' }}
              />
            </div>
            <div className="input-group" style={{ marginBottom: 0, flex: 1 }}>
              <label className="input-label">XP Atual</label>
              <input
                type="number"
                className="input-field"
                value={status.xpAtual !== undefined ? status.xpAtual : 0}
                onChange={(e) => handleStatusVal('xpAtual', e.target.value)}
                style={{ padding: '6px', textAlign: 'center' }}
              />
            </div>
          </div>

          {/* Atributos Derivados */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-around', 
            background: 'rgba(0,0,0,0.2)', 
            padding: '10px', 
            borderRadius: '8px', 
            border: '1px solid var(--border-color)',
            flex: '1 1 100%'
          }}>
            {[
              { label: 'Razão', val: derived.razao },
              { label: 'Carga', val: `${derived.carga * 25}kg` },
              { label: 'Ambição', val: derived.ambicao }
            ].map((der, idx) => (
              <div key={idx} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '500' }}>{der.label}</div>
                <div style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--accent-secondary)', marginTop: '2px' }}>{der.val}</div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Tabela de Arma(s) e Escudo */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <h4 style={{ marginBottom: '12px', color: '#fff' }}>Armas & Escudo</h4>
        
        {/* Armas */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '3fr 1fr 1fr 1fr 1fr 1fr 1fr', 
            gap: '8px', 
            padding: '4px 8px',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            color: 'var(--text-muted)',
            textAlign: 'center'
          }}>
            <div style={{ textAlign: 'left' }}>Arma(s)</div>
            <div>Lv</div>
            <div>RP</div>
            <div>ATK.F</div>
            <div>ATK.M</div>
            <div>ATK.E</div>
            <div>ATK.P</div>
          </div>

          {equipamentos.armas.map((arma, idx) => (
            <div key={idx} style={{ 
              display: 'grid', 
              gridTemplateColumns: '3fr 1fr 1fr 1fr 1fr 1fr 1fr', 
              gap: '8px'
            }}>
              <input
                type="text"
                placeholder={`Arma ${idx + 1}...`}
                value={arma.nome}
                onChange={(e) => handleEquipamentoChange('armas', idx, 'nome', e.target.value)}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  padding: '4px 8px',
                  outline: 'none'
                }}
              />
              {['lv', 'rp', 'atkF', 'atkM', 'atkE', 'atkP'].map(field => (
                <input
                  key={field}
                  type="text"
                  value={arma[field]}
                  onChange={(e) => handleEquipamentoChange('armas', idx, field, e.target.value)}
                  style={{
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '4px',
                    color: '#fff',
                    fontSize: '0.85rem',
                    padding: '4px 2px',
                    textAlign: 'center',
                    outline: 'none'
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Escudo */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '3fr 1fr 1fr 1fr 1fr 1fr 1fr', 
            gap: '8px', 
            padding: '4px 8px',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            color: 'var(--text-muted)',
            textAlign: 'center'
          }}>
            <div style={{ textAlign: 'left' }}>Escudo</div>
            <div>Lv</div>
            <div>RP</div>
            <div>DEF.F</div>
            <div>DEF.M</div>
            <div>DEF.E</div>
            <div>DEF.P</div>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '3fr 1fr 1fr 1fr 1fr 1fr 1fr', 
            gap: '8px'
          }}>
            <input
              type="text"
              placeholder="Escudo..."
              value={equipamentos.escudo.nome}
              onChange={(e) => handleEscudoChange('nome', e.target.value)}
              style={{
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid var(--border-color)',
                borderRadius: '4px',
                color: '#fff',
                fontSize: '0.85rem',
                padding: '4px 8px',
                outline: 'none'
              }}
            />
            {['lv', 'rp', 'defF', 'defM', 'defE', 'defP'].map(field => (
              <input
                key={field}
                type="text"
                value={equipamentos.escudo[field]}
                onChange={(e) => handleEscudoChange(field, e.target.value)}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  padding: '4px 2px',
                  textAlign: 'center',
                  outline: 'none'
                }}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Tabela de Armadura(s) */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <h4 style={{ marginBottom: '12px', color: '#fff' }}>Armaduras</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1.5fr 3fr 1fr 1fr 1fr 1fr 1fr 1fr', 
            gap: '8px', 
            padding: '4px 8px',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            color: 'var(--text-muted)',
            textAlign: 'center'
          }}>
            <div style={{ textAlign: 'left' }}>Slot</div>
            <div style={{ textAlign: 'left' }}>Peça de Armadura</div>
            <div>Lv</div>
            <div>RP</div>
            <div>DEF.F</div>
            <div>DEF.M</div>
            <div>DEF.E</div>
            <div>DEF.P</div>
          </div>

          {equipamentos.armaduras.map((armadura, idx) => (
            <div key={idx} style={{ 
              display: 'grid', 
              gridTemplateColumns: '1.5fr 3fr 1fr 1fr 1fr 1fr 1fr 1fr', 
              gap: '8px',
              alignItems: 'center'
            }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-secondary)', fontWeight: 'bold' }}>{armadura.slot}</span>
              <input
                type="text"
                placeholder="Equipar..."
                value={armadura.nome}
                onChange={(e) => handleEquipamentoChange('armaduras', idx, 'nome', e.target.value)}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  padding: '4px 8px',
                  outline: 'none'
                }}
              />
              {['lv', 'rp', 'defF', 'defM', 'defE', 'defP'].map(field => (
                <input
                  key={field}
                  type="text"
                  value={armadura[field]}
                  onChange={(e) => handleEquipamentoChange('armaduras', idx, field, e.target.value)}
                  style={{
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '4px',
                    color: '#fff',
                    fontSize: '0.85rem',
                    padding: '4px 2px',
                    textAlign: 'center',
                    outline: 'none'
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Itens e Objetos */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <h4 style={{ marginBottom: '12px', color: '#fff' }}>Itens / Objetos (Capacidade: {maxSlots} slots)</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '3fr 1fr 1.5fr 4.5fr', 
            gap: '8px', 
            padding: '4px 8px',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            color: 'var(--text-muted)'
          }}>
            <div>Item/Objeto</div>
            <div style={{ textAlign: 'center' }}>Nº</div>
            <div style={{ textAlign: 'center' }}>RP</div>
            <div>Descrição / Efeito</div>
          </div>

          {itemSlots.map((item, idx) => (
            <div key={idx} style={{ 
              display: 'grid', 
              gridTemplateColumns: '3fr 1fr 1.5fr 4.5fr', 
              gap: '8px'
            }}>
              <input
                type="text"
                placeholder={`Item ${idx + 1}...`}
                value={item.nome}
                onChange={(e) => handleEquipamentoChange('itens', idx, 'nome', e.target.value)}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  padding: '4px 8px',
                  outline: 'none'
                }}
              />
              <input
                type="text"
                value={item.quantidade}
                onChange={(e) => handleEquipamentoChange('itens', idx, 'quantidade', e.target.value)}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  padding: '4px 2px',
                  textAlign: 'center',
                  outline: 'none'
                }}
              />
              <input
                type="text"
                value={item.rp}
                onChange={(e) => handleEquipamentoChange('itens', idx, 'rp', e.target.value)}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  padding: '4px 2px',
                  textAlign: 'center',
                  outline: 'none'
                }}
              />
              <input
                type="text"
                placeholder="Descrição rápida..."
                value={item.descricao}
                onChange={(e) => handleEquipamentoChange('itens', idx, 'descricao', e.target.value)}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  padding: '4px 8px',
                  outline: 'none'
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Moedas */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <h4 style={{ marginBottom: '12px', color: '#fff' }}>Moedas / Pecúnias</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {[
            { label: 'Platina (P.P.)', key: 'platina', color: '#e5e7eb' },
            { label: 'Ouro (P.O.)', key: 'ouro', color: '#fbbf24' },
            { label: 'Prata (P.Pr)', key: 'prata', color: '#9ca3af' },
            { label: 'Bronze (P.B.)', key: 'bronze', color: '#b45309' }
          ].map(coin => (
            <div key={coin.key} style={{ 
              background: 'rgba(0,0,0,0.2)', 
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              padding: '10px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.8rem', color: coin.color, fontWeight: 'bold', marginBottom: '6px' }}>{coin.label}</div>
              <input
                type="text"
                value={equipamentos.moedas[coin.key]}
                onChange={(e) => handleMoedaChange(coin.key, e.target.value)}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  color: '#fff',
                  width: '80px',
                  textAlign: 'center',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  padding: '4px'
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Talentos, Buffs, Defeitos, Debuffs */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {[
            { label: 'Talentos', key: 'talentos', color: 'var(--success)' },
            { label: 'Buffs', key: 'buffs', color: 'var(--accent-primary)' },
            { label: 'Defeitos', key: 'defeitos', color: 'var(--danger)' },
            { label: 'Debuffs', key: 'debuffs', color: 'var(--warning)' }
          ].map(col => {
            const list = detalhes[col.key] || ['', '', ''];
            return (
              <div key={col.key}>
                <h5 style={{ color: col.color, fontWeight: 'bold', marginBottom: '8px', fontSize: '0.9rem' }}>{col.label}</h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {list.map((val, idx) => (
                    <input
                      key={idx}
                      type="text"
                      placeholder={`Editar ${col.label.slice(0, -1)}...`}
                      value={val}
                      onChange={(e) => handleDetalheChange(col.key, idx, e.target.value)}
                      style={{
                        background: 'rgba(0,0,0,0.3)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        color: '#fff',
                        fontSize: '0.8rem',
                        padding: '4px 6px',
                        outline: 'none'
                      }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Condições */}
      <div className="glass-panel" style={{ padding: '16px' }}>
        <div className="input-group" style={{ marginBottom: 0 }}>
          <label className="input-label" htmlFor="condicoes-panel">Condições Ativas / Efeitos de Status</label>
          <textarea
            id="condicoes-panel"
            placeholder="Ex: Envenenado (Aracnas imune), Sob efeito de elixir magico, etc..."
            value={conceito.condicoes || ''}
            onChange={(e) => handleBioChange('condicoes', e.target.value)}
            style={{
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              color: '#fff',
              fontFamily: 'inherit',
              fontSize: '0.85rem',
              padding: '10px',
              outline: 'none',
              resize: 'vertical',
              minHeight: '60px'
            }}
          />
        </div>
      </div>

    </div>
  );
}
