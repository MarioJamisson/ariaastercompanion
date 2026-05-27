import React, { useEffect } from 'react';
import { useCharacter } from '../../context/CharacterContext';
import { obterBonusDeRaca } from '../../utils/rules';
import LeftColumn from './LeftColumn';
import RightColumn from './RightColumn';

export default function LayoutPainel({ onExit }) {
  const { character, setFullCharacter } = useCharacter();

  useEffect(() => {
    // Inicialização dos poços se estiverem em zero
    if (character.status.hp.total === 0) {
      const bonus = obterBonusDeRaca(character.raca.macro, character.raca.especie);
      
      const baseHp = 10 + bonus.hp; 
      const baseMp = 20;
      const baseAtk = 8 + bonus.atk;
      const baseDef = 12;

      // Tradução de talentos/defeitos selecionados no Wizard para a tabela de texto
      const talentosNomes = character.customizacao.talentos.map(tid => {
        if (tid === 't1') return 'Carismático';
        if (tid === 't2') return 'Veloz';
        if (tid === 't3') return 'Ambidestro';
        if (tid === 't4') return 'Tolerância à Dor';
        return '';
      }).filter(Boolean);

      const defeitosNomes = character.customizacao.defeitos.map(did => {
        if (did === 'd1') return 'Desnutrido';
        if (did === 'd2') return 'Uva Passa';
        if (did === 'd3') return 'Bobão';
        if (did === 'd4') return 'Hemofilia';
        return '';
      }).filter(Boolean);

      // Preenche até 3 itens na lista com strings vazias para manter o tamanho fixo
      const talentosList = [...talentosNomes, '', '', ''].slice(0, 3);
      const defeitosList = [...defeitosNomes, '', '', ''].slice(0, 3);

      setFullCharacter({
        ...character,
        status: {
          ...character.status,
          hp: { total: baseHp, atual: baseHp, extra: 0, baseRoll: baseHp - bonus.hp },
          mp: { total: baseMp, atual: baseMp, extra: 0, baseRoll: baseMp },
          atk: { total: baseAtk, atual: baseAtk, extra: 0, baseRoll: baseAtk - bonus.atk },
          def: { total: baseDef, atual: baseDef, extra: 0, baseRoll: baseDef }
        },
        detalhes: {
          talentos: talentosList,
          buffs: ['', '', ''],
          defeitos: defeitosList,
          debuffs: ['', '', '']
        }
      });
    }
  }, []);

  return (
    <div className="animation-fade-in" style={{ width: '100%' }}>
      {/* Top Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '24px',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '16px'
      }}>
        <div>
          <h2 style={{ fontSize: '2rem', background: 'linear-gradient(135deg, #fff, var(--accent-primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {character.conceito.nome || 'Personagem'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '4px' }}>
            {character.raca.especie} {character.classe.nome} {character.classe.estirpe ? `(${character.classe.estirpe})` : ''}
          </p>
        </div>
        <button className="btn btn-secondary" onClick={onExit} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
          Sair da Ficha
        </button>
      </div>

      {/* Grid Central */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 2.5fr', gap: '20px' }}>
        <LeftColumn />
        <RightColumn />
      </div>
    </div>
  );
}
