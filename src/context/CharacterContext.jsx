import React, { createContext, useContext, useState } from 'react';

const CharacterContext = createContext();

export const estadoInicial = {
  conceito: {
    nome: '',
    jogador: '',
    alinhamento: '',
    subclasse: '',
    guilda: '',
    reino: '',
    deidade: '',
    bencao: '',
    titulo: '',
    idade: '',
    altura: '',
    peso: '',
    sexo: '',
    condicoes: '',
    afinidadeMagica: '',
    atributosMagicos: ''
  },
  raca: {
    macro: '',
    especie: ''
  },
  classe: {
    nome: '',
    estirpe: ''
  },
  rankings: {
    combate: 0,
    ameaca: 0,
    guilda: 0,
    magia: 0,
    categoriaEqps: '',
    arma: '',
    armadura: '',
    escudo: '',
    armadilha: ''
  },
  atributosBase: {
    FOR: 10,
    DES: 10,
    CON: 10,
    INT: 10,
    SAB: 10,
    CAR: 10,
    AGL: 10,
    ESP: 10,
  },
  pericias: {
    // CON
    'Observação': false,
    'Prontidão': false,
    'Sobrevivência': false,
    'Sentir Motivação': false,
    'CON_Extra': '',
    'CON_Extra_Treinada': false,
    
    // CAR
    'Atuação': false,
    'Blefar': false,
    'Disfarce': false,
    'Obter Informações': false,
    'Domador de Animais': false,
    'Domador de Feras': false,
    'Domador de Monstro': false,
    'CAR_Extra': '',
    'CAR_Extra_Treinada': false,

    // ESP
    'Afinidade mágica': false,
    'Canalização': false,
    'Detectar magia': false,
    'Identifica magia': false,
    'Concentração': false,
    'ESP_Extra': '',
    'ESP_Extra_Treinada': false,

    // SAB
    'Aptidão Intuitiva': false,
    'Cavalgar': false,
    'Enigma': false,
    'Idiomas': false,
    'Jogos': false,
    'Rastrear': false,
    'SAB_Extra': '',
    'SAB_Extra_Treinada': false,

    // INT
    'Decifrar': false,
    'Opera Máquinas': false,
    'Navegação': false,
    'Pilota Veículos': false,
    'Pilota Aeronaves': false,
    'Pilota Mechas': false,
    'Pesquisador': false,
    'Usar Tecnologia': false,
    'INT_Extra': '',
    'INT_Extra_Treinada': false,

    // FOR
    'Demolição': false,
    'Escalar': false,
    'Lâminas Duplas': false,
    'Natação': false,
    'FOR_Extra': '',
    'FOR_Extra_Treinada': false,

    // DES
    'Abrir Fechadura': false,
    'Material Bélico': false,
    'Pontaria': false,
    'Procurar': false,
    'Reparo': false,
    'Usar cordas': false,
    'DES_Extra': '',
    'DES_Extra_Treinada': false,

    // AGL
    'Acrobata': false,
    'Agilidade': false,
    'Atletismo': false,
    'Furtividade': false,
    'Roubo': false,
    'AGL_Extra': '',
    'AGL_Extra_Treinada': false
  },
  customizacao: {
    talentos: [],
    defeitos: [],
    subclasseBonusRolado: false,
    subclasseBonusPontos: 0,
  },
  status: {
    nivel: 1,
    nivelMagia: 0,
    xpTotal: 0,
    xpAtual: 0,
    hp: { total: 0, atual: 0, extra: 0 },
    mp: { total: 0, atual: 0, extra: 0 },
    atk: { total: 0, atual: 0, extra: 0 },
    def: { total: 0, atual: 0, extra: 0 }
  },
  sobrevivencia: {
    fome: 0,
    sede: 0,
    cansaco: 0,
  },
  equipamentos: {
    armas: [
      { nome: '', lv: '', rp: '', atkF: '', atkM: '', atkE: '', atkP: '' },
      { nome: '', lv: '', rp: '', atkF: '', atkM: '', atkE: '', atkP: '' },
      { nome: '', lv: '', rp: '', atkF: '', atkM: '', atkE: '', atkP: '' }
    ],
    escudo: { nome: '', lv: '', rp: '', defF: '', defM: '', defE: '', defP: '' },
    armaduras: [
      { slot: 'Elmo', nome: '', lv: '', rp: '', defF: '', defM: '', defE: '', defP: '' },
      { slot: 'Ombreiras', nome: '', lv: '', rp: '', defF: '', defM: '', defE: '', defP: '' },
      { slot: 'Peitoral', nome: '', lv: '', rp: '', defF: '', defM: '', defE: '', defP: '' },
      { slot: 'Perneiras', nome: '', lv: '', rp: '', defF: '', defM: '', defE: '', defP: '' },
      { slot: 'Botas', nome: '', lv: '', rp: '', defF: '', defM: '', defE: '', defP: '' }
    ],
    itens: [
      { nome: '', quantidade: '', rp: '', descricao: '' },
      { nome: '', quantidade: '', rp: '', descricao: '' },
      { nome: '', quantidade: '', rp: '', descricao: '' },
      { nome: '', quantidade: '', rp: '', descricao: '' },
      { nome: '', quantidade: '', rp: '', descricao: '' },
      { nome: '', quantidade: '', rp: '', descricao: '' }
    ],
    moedas: {
      platina: '',
      ouro: '',
      prata: '',
      bronze: ''
    }
  },
  detalhes: {
    talentos: ['', '', ''],
    buffs: ['', '', ''],
    defeitos: ['', '', ''],
    debuffs: ['', '', '']
  }
};

export function CharacterProvider({ children }) {
  const [character, setCharacter] = useState(estadoInicial);

  const updateSection = (section, data) => {
    setCharacter(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }));
  };

  const setFullCharacter = (newChar) => {
    setCharacter(newChar);
  };

  const incrementaSobrevivencia = (barra, incremento) => {
    setCharacter(prev => {
      let novoValor = prev.sobrevivencia[barra] + incremento;
      if (novoValor < 0) novoValor = 0;
      if (novoValor > 10) novoValor = 10;
      return {
        ...prev,
        sobrevivencia: {
          ...prev.sobrevivencia,
          [barra]: novoValor
        }
      };
    });
  };

  const value = {
    character,
    updateSection,
    setFullCharacter,
    incrementaSobrevivencia,
  };

  return (
    <CharacterContext.Provider value={value}>
      {children}
    </CharacterContext.Provider>
  );
}

export const useCharacter = () => useContext(CharacterContext);
