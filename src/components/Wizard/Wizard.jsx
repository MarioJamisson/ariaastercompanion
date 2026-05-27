import React, { useState } from 'react';
import { useCharacter } from '../../context/CharacterContext';
import { classesOficiais, subclassesOficiais, guildasOficiais, especiesDetalhes, obterRanksPorNivel } from '../../utils/rules';

import Step1Conceito from './Step1Conceito';
import Step2Raca from './Step2Raca';
import Step3Classe from './Step3Classe';
import Step4Atributos from './Step4Atributos';
import Step5Customizacao from './Step5Customizacao';

export default function Wizard({ onComplete, onCancel }) {
  const [currentStep, setCurrentStep] = useState(1);
  const { character, setFullCharacter } = useCharacter();

  const totalSteps = 5;

  const handleNext = () => {
    // Validação do Step 3: Deidade obrigatória se a subclass exigir
    if (currentStep === 3) {
      const subKey = character.conceito.subclasse;
      const subData = subclassesOficiais[subKey];
      if (subData && subData.deidadeObrigatoria && !character.conceito.deidade) {
        alert(`⚠️ Para a Subclasse ${subKey}, é obrigatório escolher uma Deidade. Por favor, volte ao Passo 1 e digite-a.`);
        return;
      }
    }

    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Concluir e calcular todos os status/equipamentos iniciais oficiais!
      concluirFicha();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const concluirFicha = () => {
    // 1. Rolar status de combate iniciais oficiais (Regra 7ª)
    // 1D12=HP/RP, 1D20=MP/EP, 1D8= ATK e 1D10= DEF
    const rollHp = Math.floor(Math.random() * 12) + 1;
    const rollMp = Math.floor(Math.random() * 20) + 1;
    const rollAtk = Math.floor(Math.random() * 8) + 1;
    const rollDef = Math.floor(Math.random() * 10) + 1;

    // 2. Rolar moedas iniciais oficiais (Regra 12ª)
    // 1D4 Platina, 1D8 Ouro, 1D12 Prata, 1D20 Bronze
    const coinPlatina = Math.floor(Math.random() * 4) + 1;
    const coinOuro = Math.floor(Math.random() * 8) + 1;
    const coinPrata = Math.floor(Math.random() * 12) + 1;
    const coinBronze = Math.floor(Math.random() * 20) + 1;

    // 3. Obter dados da espécie
    const espKey = character.raca.especie;
    const espDet = especiesDetalhes[espKey];
    const espBonus = espDet ? espDet.bonus : { hp: 0, mp: 0, atk: 0, def: 0 };

    // 4. Obter dados da guilda
    const guildKey = character.conceito.guilda;
    const guildDet = guildasOficiais[guildKey];
    const guildBonus = guildDet ? guildDet.bonus : { hp: 0, mp: 0, atk: 0, def: 0 };

    // 5. Obter dados da subclass
    const subKey = character.conceito.subclasse;
    const subDet = subclassesOficiais[subKey];
    const subBonusDef = subDet ? subDet.bonusDef : 0;
    const subBonusAmb = subDet ? subDet.bonusAmb : 0;

    // 6. Calcular rankings por Nível inicial (Nível 1)
    const ranks = obterRanksPorNivel(1);

    // Totais iniciais acumulando: Rolo + Espécie + Guilda + Rankings + Subclasse
    const finalHpTotal = rollHp + espBonus.hp + guildBonus.hp + ranks.guilda.bonusHp;
    const finalMpTotal = rollMp + espBonus.mp + guildBonus.mp + ranks.magia.bonusMp;
    const finalAtkTotal = rollAtk + espBonus.atk + guildBonus.atk + ranks.ameaca.bonusAtk;
    const finalDefTotal = rollDef + espBonus.def + guildBonus.def + ranks.combate.bonusDef + subBonusDef;

    // 7. Equipamentos e habilidades da Classe
    const classKey = character.classe.nome;
    const classDet = classesOficiais[classKey];

    let armasIniciais = [
      { nome: '', lv: '', rp: '', atkF: '', atkM: '', atkE: '', atkP: '' },
      { nome: '', lv: '', rp: '', atkF: '', atkM: '', atkE: '', atkP: '' },
      { nome: '', lv: '', rp: '', atkF: '', atkM: '', atkE: '', atkP: '' }
    ];
    let itensIniciais = [
      { nome: '', quantidade: '', rp: '', descricao: '' },
      { nome: '', quantidade: '', rp: '', descricao: '' },
      { nome: '', quantidade: '', rp: '', descricao: '' },
      { nome: '', quantidade: '', rp: '', descricao: '' },
      { nome: '', quantidade: '', rp: '', descricao: '' },
      { nome: '', quantidade: '', rp: '', descricao: '' }
    ];

    if (classDet) {
      // Injeta equipamento inicial na primeira linha
      if (classKey === 'Arqueiro(a)') {
        armasIniciais[0] = { nome: 'Arco de madeira', lv: '1', rp: '10', atkF: '3', atkM: '0', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: 'Aljava (com 6 flechas de aço)', quantidade: '1', rp: '5', descricao: 'Armazenamento de flechas' };
      } else if (classKey === 'Aventureiro(a)') {
        armasIniciais[0] = { nome: 'Adaga enferrujada', lv: '1', rp: '8', atkF: '2', atkM: '0', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: 'Kit do aventureiro', quantidade: '1', rp: '10', descricao: 'Exploração geral' };
      } else if (classKey === 'Bárbaro(a)') {
        armasIniciais[0] = { nome: 'Clava de ferro-esmeralda', lv: '1', rp: '15', atkF: '5', atkM: '0', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: 'Armadura de ferro', quantidade: '1', rp: '20', descricao: 'Pesada' };
      } else if (classKey === 'Cavaleiro(a)' || classKey === 'Ranger') {
        armasIniciais[0] = { nome: 'Adaga enferrujada', lv: '1', rp: '8', atkF: '2', atkM: '0', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: 'Kit de sobrevivência', quantidade: '1', rp: '10', descricao: 'Uso florestal' };
      } else if (classKey === 'Viking') {
        armasIniciais[0] = { nome: 'Lábris', lv: '1', rp: '18', atkF: '6', atkM: '0', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: 'Armadura de ferro', quantidade: '1', rp: '20', descricao: 'Viking' };
      } else if (classKey === 'Assassino(a)') {
        armasIniciais[0] = { nome: 'Espada Crystal-Red', lv: '1', rp: '14', atkF: '4', atkM: '0', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: 'Poção de disfarce', quantidade: '1', rp: '2', descricao: 'Consumível' };
      } else if (classKey === 'Pistoleiro(a)') {
        armasIniciais[0] = { nome: 'Fire Bee (Pistola)', lv: '1', rp: '12', atkF: '5', atkM: '0', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: 'Caixa de bala (8 balas)', quantidade: '1', rp: '2', descricao: 'Munição' };
      } else if (classKey === 'Artesão') {
        itensIniciais[0] = { nome: 'Armadura de aço', quantidade: '1', rp: '30', descricao: 'Artesão' };
        itensIniciais[1] = { nome: 'Diamante', quantidade: '3', rp: '10', descricao: 'Gemas de forja' };
      } else if (classKey === 'Alquimista') {
        itensIniciais[0] = { nome: 'Kit de alquimia', quantidade: '1', rp: '12', descricao: 'Laboratório móvel' };
        itensIniciais[1] = { nome: 'Diário de campo', quantidade: '1', rp: '5', descricao: 'Anotações' };
      } else if (classKey === 'Cientista') {
        itensIniciais[0] = { nome: 'Kit de alquimia', quantidade: '1', rp: '12', descricao: 'Laboratório móvel' };
        itensIniciais[1] = { nome: 'Ácido sulfúrico', quantidade: '3', rp: '2', descricao: 'Ingrediente químico' };
      } else if (classKey === 'Ferreiro') {
        armasIniciais[0] = { nome: 'Marreta de cristal', lv: '1', rp: '25', atkF: '7', atkM: '0', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: 'Armadura de aço', quantidade: '1', rp: '30', descricao: 'Pesada' };
      } else if (classKey === 'Bardo(a)') {
        itensIniciais[0] = { nome: 'Banjo de acácia', quantidade: '1', rp: '10', descricao: 'Instrumento musical' };
        itensIniciais[1] = { nome: 'Armadura de seda', quantidade: '1', rp: '8', descricao: 'Leve' };
      } else if (classKey === 'Cartógrafo(a)') {
        itensIniciais[0] = { nome: 'Diário de campo', quantidade: '1', rp: '5', descricao: 'Anotações' };
        itensIniciais[1] = { nome: 'Armadura de Aço', quantidade: '1', rp: '25', descricao: 'Média' };
      } else if (classKey === 'Diplomata') {
        itensIniciais[0] = { nome: 'Mochila M', quantidade: '1', rp: '10', descricao: 'Carga ampliada' };
        itensIniciais[1] = { nome: 'Armadura de cristal', quantidade: '1', rp: '20', descricao: 'Média' };
      } else if (classKey === 'Feiticeiro(a)') {
        itensIniciais[0] = { nome: 'Kit de ritual', quantidade: '1', rp: '8', descricao: 'Conjuração' };
        itensIniciais[1] = { nome: 'Frasco de sangue de deuses', quantidade: '3', rp: '5', descricao: 'Reagente' };
      } else if (classKey === 'Mago(a)' || classKey === 'Clérigo') {
        armasIniciais[0] = { nome: 'Cajado pequeno', lv: '3', rp: '12', atkF: '2', atkM: '4', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: classKey === 'Mago(a)' ? 'Poção de cura Lv1' : 'Poção de cura Lv3', quantidade: classKey === 'Mago(a)' ? '1' : '2', rp: '2', descricao: 'Consumível' };
      } else if (classKey === 'Druida' || classKey === 'Monge(a)') {
        armasIniciais[0] = { nome: 'Galho de jucá', lv: '1', rp: '10', atkF: '3', atkM: '0', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: classKey === 'Druida' ? 'Poção de mana Lv1' : 'Poção de luz do dia', quantidade: classKey === 'Druida' ? '1' : '2', rp: '2', descricao: 'Consumível' };
      } else if (classKey === 'Curandeiro(a)') {
        itensIniciais[0] = { nome: 'Pomada de dente-de-leão', quantidade: '4', rp: '1', descricao: 'Cura simples' };
        itensIniciais[1] = { nome: 'Poção de regeneração', quantidade: '2', rp: '3', descricao: 'Regenera status' };
      } else if (classKey === 'Paladino(a)') {
        armasIniciais[0] = { nome: 'Espada de Aço-diamante', lv: '1', rp: '20', atkF: '5', atkM: '0', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: 'Armadura de aço Lv0', quantidade: '1', rp: '25', descricao: 'Pesada' };
      } else if (classKey === 'Templário(a)') {
        armasIniciais[0] = { nome: 'Lâmina do sol', lv: '1', rp: '20', atkF: '5', atkM: '0', atkE: '0', atkP: '0' };
        itensIniciais[0] = { nome: 'Armadura de aço Lv0', quantidade: '1', rp: '25', descricao: 'Pesada' };
      }
    }

    // 8. Perícias Extras de Estirpe
    let novasPericias = { ...character.pericias };
    const estKey = character.classe.estirpe;
    if (classKey === 'Artesão') {
      if (estKey === 'Joalheiro') { novasPericias.DES_Extra = 'Joalheiro'; novasPericias.DES_Extra_Treinada = true; }
      else if (estKey === 'Carpinteiro') { novasPericias.DES_Extra = 'Carpintaria'; novasPericias.DES_Extra_Treinada = true; }
      else if (estKey === 'Alfaiate') { novasPericias.DES_Extra = 'Alfaiate'; novasPericias.DES_Extra_Treinada = true; }
    } else if (classKey === 'Monge(a)' && estKey === 'Sábio') {
      novasPericias.FOR_Extra = 'Lutador'; novasPericias.FOR_Extra_Treinada = true;
    } else if ((classKey === 'Paladino(a)' || classKey === 'Templário(a)') && estKey === 'Cavaleiro') {
      novasPericias.SAB_Extra = 'Cavalgar'; novasPericias.SAB_Extra_Treinada = true;
    } else if (classKey === 'Templário(a)' && estKey === 'Sagrada') {
      novasPericias.ESP_Extra = 'Sacerdócio'; novasPericias.ESP_Extra_Treinada = true;
    }

    // 9. Rankings de Categorias
    let rankingsFinal = {
      combate: 1,
      ameaca: 1,
      guilda: 1,
      magia: 1,
      categoriaEqps: 'Iniciante',
      arma: classDet ? classDet.categorias.arma : 'Leve',
      armadura: classDet ? classDet.categorias.armadura : 'Leve',
      escudo: classDet ? classDet.categorias.escudo : 'Leve',
      armadilha: classDet ? classDet.categorias.armadilha : 'Leve'
    };

    // Atualiza o estado completo da ficha!
    setFullCharacter({
      ...character,
      status: {
        nivel: 1,
        nivelMagia: ranks.magia.maxMagicLvl,
        xpTotal: 0,
        xpAtual: 0,
        hp: { total: finalHpTotal, atual: finalHpTotal, extra: 0, baseRoll: rollHp },
        mp: { total: finalMpTotal, atual: finalMpTotal, extra: 0, baseRoll: rollMp },
        atk: { total: finalAtkTotal, atual: finalAtkTotal, extra: 0, baseRoll: rollAtk },
        def: { total: finalDefTotal, atual: finalDefTotal, extra: 0, baseRoll: rollDef }
      },
      equipamentos: {
        armas: armasIniciais,
        escudo: { nome: classKey === 'Cavaleiro(a)' ? 'Escudo de aço' : '', lv: classKey === 'Cavaleiro(a)' ? '1' : '', rp: classKey === 'Cavaleiro(a)' ? '15' : '', defF: classKey === 'Cavaleiro(a)' ? '4' : '', defM: '0', defE: '0', defP: '0' },
        armaduras: [
          { slot: 'Elmo', nome: '', lv: '', rp: '', defF: '', defM: '', defE: '', defP: '' },
          { slot: 'Ombreiras', nome: '', lv: '', rp: '', defF: '', defM: '', defE: '', defP: '' },
          { slot: 'Peitoral', nome: '', lv: '', rp: '', defF: '', defM: '', defE: '', defP: '' },
          { slot: 'Perneiras', nome: '', lv: '', rp: '', defF: '', defM: '', defE: '', defP: '' },
          { slot: 'Botas', nome: '', lv: '', rp: '', defF: '', defM: '', defE: '', defP: '' }
        ],
        itens: itensIniciais,
        moedas: {
          platina: coinPlatina,
          ouro: coinOuro,
          prata: coinPrata,
          bronze: coinBronze
        }
      },
      pericias: novasPericias,
      rankings: rankingsFinal
    });

    onComplete();
  };

  return (
    <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '24px', color: 'var(--accent-secondary)' }}>Criação de Personagem</h2>
      
      {/* Indicador de Passos */}
      <div className="step-indicator">
        {Array.from({ length: totalSteps }).map((_, index) => {
          const stepNumber = index + 1;
          let dotClass = 'step-dot';
          if (stepNumber === currentStep) dotClass += ' active';
          else if (stepNumber < currentStep) dotClass += ' completed';
          
          return (
            <div key={index} style={{ display: 'flex', alignItems: 'center' }}>
              <div className={dotClass} title={`Passo ${stepNumber}`}></div>
              {index < totalSteps - 1 && (
                <div style={{
                  width: '40px', 
                  height: '2px', 
                  background: stepNumber < currentStep ? 'var(--accent-primary)' : 'var(--border-color)',
                  margin: '0 8px'
                }}></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Renderização Condicional */}
      <div style={{ minHeight: '380px', marginBottom: '32px' }}>
        {currentStep === 1 && <Step1Conceito />}
        {currentStep === 2 && <Step2Raca />}
        {currentStep === 3 && <Step3Classe />}
        {currentStep === 4 && <Step4Atributos />}
        {currentStep === 5 && <Step5Customizacao />}
      </div>

      {/* Controles do Wizard */}
      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
        {currentStep === 1 ? (
          <button className="btn btn-danger" onClick={onCancel}>
            Cancelar
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handlePrev}>
            Anterior
          </button>
        )}

        <button className="btn btn-primary" onClick={handleNext}>
          {currentStep === totalSteps ? 'Finalizar e Rolar Ficha' : 'Próximo Passo'}
        </button>
      </div>
    </div>
  );
}
