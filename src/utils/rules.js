export const periciasPorAtributo = {
  CON: ['Observação', 'Prontidão', 'Sobrevivência', 'Sentir Motivação'],
  CAR: ['Atuação', 'Blefar', 'Disfarce', 'Obter Informações', 'Domador de Animais', 'Domador de Feras', 'Domador de Monstro'],
  ESP: ['Afinidade mágica', 'Canalização', 'Detectar magia', 'Identifica magia', 'Concentração'],
  SAB: ['Aptidão Intuitiva', 'Cavalgar', 'Enigma', 'Idiomas', 'Jogos', 'Rastrear'],
  INT: ['Decifrar', 'Opera Máquinas', 'Navegação', 'Pilota Veículos', 'Pilota Aeronaves', 'Pilota Mechas', 'Pesquisador', 'Usar Tecnologia'],
  FOR: ['Demolição', 'Escalar', 'Lâminas Duplas', 'Natação'],
  DES: ['Abrir Fechadura', 'Material Bélico', 'Pontaria', 'Procurar', 'Reparo', 'Usar cordas'],
  AGL: ['Acrobata', 'Agilidade', 'Atletismo', 'Furtividade', 'Roubo']
};

export const calcularModificador = (valor) => {
  if (valor === undefined || valor === null) return 0;
  if (valor <= 1) return -6;
  if (valor === 2) return -5;
  if (valor === 3) return -4;
  if (valor === 4) return -3;
  if (valor >= 5 && valor <= 6) return -2;
  if (valor >= 7 && valor <= 8) return -1;
  if (valor >= 9 && valor <= 10) return 0;
  if (valor >= 11 && valor <= 13) return 1;
  if (valor >= 14 && valor <= 16) return 2;
  if (valor >= 17 && valor <= 18) return 3;
  if (valor === 19) return 4;
  return 5; // 20 ou mais
};

export const calcularValorPericia = (nomePericia, attrKey, character) => {
  const attrValue = character.atributosBase[attrKey] || 10;
  let modAttr = calcularModificador(attrValue);
  
  let isTrained = false;
  if (nomePericia.endsWith('_Extra')) {
    const extraTrainedKey = `${attrKey}_Extra_Treinada`;
    isTrained = character.pericias[extraTrainedKey] === true;
  } else {
    isTrained = character.pericias[nomePericia] === true;
  }
  
  let valor = modAttr + (isTrained ? 3 : 0);
  
  const { fome, sede, cansaco } = character.sobrevivencia;
  
  if (['CAR', 'INT', 'SAB', 'ESP'].includes(attrKey)) {
    valor += obterPenalidadeSobrevivencia(cansaco);
  }
  if (['CON', 'FOR'].includes(attrKey)) {
    const isFungy = character.raca.macro === 'Fungy / Flora';
    if (!isFungy) {
      valor += obterPenalidadeSobrevivencia(fome);
    }
  }
  if (['AGL', 'DES'].includes(attrKey)) {
    valor += obterPenalidadeSobrevivencia(sede);
  }
  
  if (character.raca.macro === 'Bestial') {
    if (['Atletismo', 'Natação', 'Escalar'].includes(nomePericia)) {
      valor += 4;
    }
  }
  
  return valor;
};

export const obterPenalidadeSobrevivencia = (pontos) => {
  if (pontos <= 0) return 0;
  if (pontos <= 2) return -1;
  if (pontos <= 4) return -2;
  if (pontos <= 6) return -3;
  if (pontos <= 8) return -4;
  if (pontos === 9) return -5;
  return -6;
};

export const racasMap = {
  'Divina': ['Celestial', 'Deuses', 'Semideuses'],
  'Infernal': ['Damon', 'Diabrete', 'Morto-vivo', 'Vampiro'],
  'Avejão': ['Banshee', 'Espectros', 'Fantasma', 'Sombras'],
  'Elemental': ['Dríade', 'Gênio', 'Ninfa', 'Silfo'],
  'Arcana': ['Dragão', 'Fada', 'Fênix', 'Kitsune'],
  'Élfica': ['Elfo da Água', 'Elfo da Floresta', 'Elfo da Lua', 'Elfo da Montanha'],
  'Feérica': ['Duende', 'Goblin', 'Gnomo', 'Leprechaun'],
  'Mythos': ['Ciclope', 'Gorgona', 'Ogro', 'Troll'],
  'Digenus': ['Centauros', 'Dragonoid', 'Sátiro', 'Sereias/Tritões'],
  'Tecnológica': ['Biotec', 'Cyborg', 'Robô'],
  'Fungy': ['Amanita', 'Onisca', 'Reishi'],
  'Flora': ['Fitóide', 'Mandrágora', 'Sanguinária'],
  'Minerion': ['Agluty', 'Golem'],
  'Bestial': ['Fera', 'Lobisomem'],
  'Sapiens': ['Anão', 'Humano'],
  'Hibrida': ['Grifo', 'Quimera']
};

export const especiesDetalhes = {
  'Celestial': {
    reino: 'Etéreo', origem: 'Ars Éden', particular: 'Uryel',
    bonus: { hp: 15, mp: 0, atk: 0, def: 0 },
    altura: '1m a 100km', idade: 'Infinito', peso: '1kg a 100t',
    peculiaridade: 'Imune a efeitos de tempo. Sobrevivência em planos físicos exige teste de CON a cada 3 rodadas ou é banido por 2 rodadas. Imune a luz/magia divina, vulnerável a espíritos. Visão no escuro 100m, detecção de mana 100m, voo.'
  },
  'Deuses': {
    reino: 'Etéreo', origem: 'Castelo de Platina', particular: 'Regeneração rápida',
    bonus: { hp: 0, mp: 0, atk: 5, def: 0 },
    altura: '1m a 50km', idade: 'Infinito', peso: '1kg a 50t',
    peculiaridade: 'Immortal, imune a efeitos de tempo. Perde imortalidade em planos físicos. Resiste a Demons, imune a ataques do mesmo atributo. Visão no escuro 50m, detecção de mana 60m, voo.'
  },
  'Morto-vivo': {
    reino: 'Espectral', origem: 'Catacumbas dos esquecidos', particular: 'Infecção',
    bonus: { hp: 15, mp: 0, atk: 0, def: 0 }, // Usará como RP
    altura: '1m a 5m', idade: 'Até 500 anos', peso: '30kg a 500kg',
    peculiaridade: 'Não sente fome, sede ou cansaço. Vulnerável a magias divinas, imune a água. Se passar de 500 anos vira monstro. Transforma mordidos em mortos-vivos.'
  },
  'Fantasma': {
    reino: 'Espectral', origem: 'Floresta espectral', particular: 'Roubo de vida',
    bonus: { hp: 15, mp: 0, atk: 0, def: 0 }, // Usará como RP
    altura: 'Menor que 5m', idade: 'Infinito', peso: 'Menos de 1kg',
    peculiaridade: 'Não sente fome/sede/cansaço. Flutua, atravessa paredes, fica tangível por 1 rodada gastando 20 MP. Vulnerável a magia divina e tempo.'
  },
  'Espectro': {
    reino: 'Espectral', origem: 'Castelo dos mortos', particular: 'Abismo',
    bonus: { hp: 0, mp: 0, atk: 0, def: 10 },
    altura: '1m a 3m', idade: 'Até 1 milênio', peso: '30kg a 200kg',
    peculiaridade: 'Visão no escuro 20m, térmica 15m. Voa nas sombras. Imune a trevas, vulnerável a divina. Pode mudar de espécie para diabrete ao absorver caos.'
  },
  'Banshee': {
    reino: 'Espectral', origem: 'Cidadela das lamentações', particular: 'Lamentação',
    bonus: { hp: 0, mp: 20, atk: 0, def: 0 },
    altura: 'Menor que 5m', idade: 'Infinito', peso: 'Menos de 1kg',
    peculiaridade: 'Grito causa 1d20+5 de dano físico. Voa, visão no escuro 20m, detecção de mana 15m. Imune a ar, vulnerável a divina. Muda de espécie com cristais elementais.'
  },
  'Dragão': {
    reino: 'Arché', origem: 'Saltygron', particular: 'Misericórdia',
    bonus: { hp: 0, mp: 0, atk: 0, def: 10 },
    altura: '2m a 15m', idade: 'Até 50 milênios', peso: '30kg a 500kg',
    peculiaridade: 'Possui 5 variações. Apenas espécie "drago" é racional. Imune ao mesmo elemento, vulnerável a dianstênio, resistente a armas sagradas.'
  },
  'Fada': {
    reino: 'Arché', origem: 'Arcárion', particular: 'Verão eterno',
    bonus: { hp: 0, mp: 20, atk: 0, def: 0 },
    altura: '10cm a 1m', idade: 'Até 1 milhão de anos', peso: '30g a 50kg',
    peculiaridade: 'Fica invisível com glamour (inútil se oponente tem ESP >= 20). Vulnerável a ferro-negro, imune ao próprio elemento, resistente a magia.'
  },
  'Fênix': {
    reino: 'Arché', origem: 'Vale dos eternos', particular: 'Sacrifício das cinzas',
    bonus: { hp: 15, mp: 0, atk: 0, def: 0 },
    altura: '50cm a 3m', idade: 'Infinito', peso: '20kg a 80kg',
    peculiaridade: 'Renasce das cinzas no nível 0 sem itens, mas mantém magias e perícias. Imune a fogo e morte, vulnerável a sementes do limbo.'
  },
  'Kitsune': {
    reino: 'Arché', origem: 'Mulyn', particular: 'Sétima dimensão',
    bonus: { hp: 0, mp: 0, atk: 5, def: 0 },
    altura: '1m a 5m', idade: 'Até 20 milênios', peso: '30kg a 120kg',
    peculiaridade: 'Transforma-se em humano. Cada cauda dá +3 de poder mágico (9 caudas indica ancião). Imune a fogo e sol arcano, vulnerável a magias espirituais.'
  },
  'Elfo da Água': {
    reino: 'Arché', origem: 'Vila do vale das conchas', particular: 'Mistério',
    bonus: { hp: 15, mp: 0, atk: 0, def: 0 },
    altura: '1.70m a 4m', idade: 'Até 30 milênios', peso: '50kg a 100kg',
    peculiaridade: 'Respiração aquática, velocidade na água +5m, visão no escuro 15m. Imune a água, ar e oceano arcano, vulnerável a gelo, resistente a lâminas.'
  },
  'Elfo da Floresta': {
    reino: 'Arché', origem: 'Vila do vale das lavandas', particular: 'Mimetismo animal',
    bonus: { hp: 0, mp: 20, atk: 0, def: 0 },
    altura: '1.70m a 4m', idade: 'Até 30 milênios', peso: '50kg a 100kg',
    peculiaridade: '+3 de camuflagem na floresta, visão no escuro 15m. Imune a terra, planta e arcanos florestais, vulnerável a fogo, resistente a água.'
  },
  'Elfo da Lua': {
    reino: 'Arché', origem: 'Vila das montanhas golias', particular: 'Forma selvagem',
    bonus: { hp: 0, mp: 0, atk: 0, def: 10 },
    altura: '1.70m a 4m', idade: 'Até 30 milênios', peso: '50kg a 100kg',
    peculiaridade: '+3 em magias de ilusão/controle, visão no escuro 15m. Imune a luz, fogo e lua arcana, vulnerável a magias espirituais, resistente a controle.'
  },
  'Elfo da Montanha': {
    reino: 'Arché', origem: 'Vila da planície de lótus', particular: 'Muralha perfeita',
    bonus: { hp: 0, mp: 0, atk: 5, def: 0 },
    altura: '1.70m a 4m', idade: 'Até 30 milênios', peso: '50kg a 100kg',
    peculiaridade: '+5 de força bruta, sem restrição de categoria de equipamentos, visão no escuro 15m. Imune a terra, cristal e arcanos de montanha, vulnerável a água.'
  },
  'Duende': {
    reino: 'Arché', origem: 'Aldeia oculta', particular: 'Salto espacial',
    bonus: { hp: 0, mp: 20, atk: 0, def: 0 },
    altura: '30cm a 50cm', idade: 'Até 2 milênios', peso: '10kg a 40kg',
    peculiaridade: 'Visão no escuro 10m, +4 em testes de encantamento. Vulnerável a ferro e aço, resistente a magias.'
  },
  'Goblin': {
    reino: 'Arché', origem: 'Ruínas de Sircy', particular: 'Lança dupla',
    bonus: { hp: 0, mp: 0, atk: 5, def: 0 },
    altura: '90cm a 1.20m', idade: 'Até 900 anos', peso: '35kg a 80kg',
    peculiaridade: 'Ataque em horda, visão no escuro 15m, audição apurada 16m. Imune a persuasão, vulnerável a lâminas.'
  },
  'Gnomo': {
    reino: 'Arché', origem: 'Floresta dos carvalhos', particular: 'Encolhimento',
    bonus: { hp: 0, mp: 0, atk: 0, def: 10 },
    altura: '70cm a 1m', idade: 'Até 600 anos', peso: '18kg a 50kg',
    peculiaridade: '+5 em testes de forja, visão no escuro 18m, conhecimento de minérios. Imune a cristal, vulnerável a água.'
  },
  'Leprechaun': {
    reino: 'Arché', origem: 'Cidade de Caynphell', particular: 'Sorte grande',
    bonus: { hp: 15, mp: 0, atk: 0, def: 0 },
    altura: '80cm a 1.10m', idade: 'Até 700 anos', peso: '20kg a 50kg',
    peculiaridade: '+2 em qualquer ação por glamour, +4 em criação de itens mágicos. Vulnerável a lâminas/projéteis/trevas, resistente a magia.'
  },
  'Ciclope': {
    reino: 'Alimária', origem: 'Cidade de mármore', particular: 'Herança',
    bonus: { hp: 0, mp: 0, atk: 0, def: 10 },
    altura: '4m a 10m', idade: 'Até 2 milênios', peso: '90kg a 2t',
    peculiaridade: 'Ganha +5 slots de inventário pessoal extra, carrega o triplo do peso. +4 em testes de forja/força/arremesso. Vulnerável a armas celestiais, resistente a dano físico. Imune a fogo/gelo.'
  },
  'Cyborg': {
    reino: 'Monartec', origem: 'Crataculys', particular: 'Base de dados',
    bonus: { hp: 15, mp: 0, atk: 0, def: 0 }, // Como RP
    altura: '1m a 2m', idade: 'Até 200 anos', peso: '60kg a 140kg',
    peculiaridade: 'Não sente fome, sede ou cansaço. +4 em força e resistência física, imune a perda de razão. Vulnerável a oxidação/ácido, imune a psíquico.'
  },
  'Robô': {
    reino: 'Monartec', origem: 'Metrópoles matriz', particular: 'Blindagem dupla',
    bonus: { hp: 0, mp: 0, atk: 0, def: 10 }, // Como RP
    altura: '50cm a 3m', idade: 'Infinito', peso: '30kg a 300kg',
    peculiaridade: 'Não sente fome, sede ou cansaço. Imortal, imune a envelhecimento e venenos. +5 em pesquisa/avaliação. Vulnerável a oxidação, ácido, lama, areia. Imune a psíquico/espiritual.'
  },
  'Amanita': {
    reino: 'Agárico', origem: 'Colônia rubra', particular: 'Zona de frutificação',
    bonus: { hp: 0, mp: 0, atk: 5, def: 0 },
    altura: '45cm a 95cm', idade: 'Até 70 anos', peso: '10kg a 45kg',
    peculiaridade: 'Não sente fome. Libera esporos venenosos em área de 5x5m (1d10 dano por 5 turnos), cura 1d20 HP de Fungy. +5 em venenos. Imune a veneno/paralisia, vulnerável a fogo/gelo.'
  },
  'Onisca': {
    reino: 'Agárico', origem: 'Colônia jaspe', particular: 'Musgo',
    bonus: { hp: 0, mp: 20, atk: 0, def: 0 },
    altura: '40cm a 1m', idade: 'Até 600 anos', peso: '15kg a 50kg',
    peculiaridade: 'Não sente fome. Vapor tóxico (7x7m, reduz razão, paralisa, debuff de 1d20+5 DEF/ATK). Comunica-se com plantas. +5 em venenos. Imune a psíquico/paralisia, resistente a veneno, vulnerável a fogo.'
  },
  'Reishi': {
    reino: 'Agárico', origem: 'Colônia Ciano', particular: 'Micélio',
    bonus: { hp: 0, mp: 0, atk: 0, def: 10 },
    altura: '35cm a 90cm', idade: 'Até 80 anos', peso: '10kg a 35kg',
    peculiaridade: 'Não sente fome. Cura 1d20 HP de envenenados/intoxicados, +5 em antídotos. Imune a veneno/paralisia/parasitas, vulnerável a fogo, resistente a físico.'
  },
  'Fitóide': {
    reino: 'Aureum', origem: 'Floresta das dríades', particular: 'Rosa do deserto',
    bonus: { hp: 15, mp: 0, atk: 0, def: 0 },
    altura: '2m a 30m', idade: 'Até 7 milênios', peso: '30kg a 5t',
    peculiaridade: 'Não sente fome. Cura 1d12 com resina, cria fruta chamariz que atrai inimigos e cura 2d20 HP (consome 25% HP). Detecção de mana 12m. Imune a água/paralisia, vulnerável a fogo/ácido.'
  },
  'Mandrágora': {
    reino: 'Aureum', origem: 'Vale das nabotatas', particular: 'Chamado da natureza',
    bonus: { hp: 0, mp: 20, atk: 0, def: 0 },
    altura: '50cm a 3m', idade: 'Até 500 anos', peso: '10kg a 100kg',
    peculiaridade: 'Não sente fome. Próximo a morrer fica latente recuperando 50% HP (só defende por 3 rodadas). Detecção de mana 15m. Imune a água/sangramento, resistente a veneno, vulnerável a gelo/fogo.'
  },
  'Sanguinária': {
    reino: 'Aureum', origem: 'Planície de acmar', particular: 'Coração da floresta',
    bonus: { hp: 0, mp: 0, atk: 0, def: 10 },
    altura: '1m a 6m', idade: 'Até 1 milênio', peso: '20kg a 300kg',
    peculiaridade: 'Não sente fome. Cura 1d12 HP removendo debuffs, florescer cura 2d20 MP ou cresce plantas (consome 25% HP). Detecção de mana 18m. Imune a água/bloqueio, resistente a gelo/raio, vulnerável a fogo/ácido.'
  },
  'Gorgona': {
    reino: 'Alimária', origem: 'Vila de granito', particular: 'Visão petrificante',
    bonus: { hp: 0, mp: 20, atk: 0, def: 0 },
    altura: '2m a 5m', idade: 'Infinito', peso: '50kg a 150kg',
    peculiaridade: 'Imortal se reproduzir a cada 2 anos. Olhar petrifica orgânicos por 8 rodadas. Imune a petrificação/paralisia, resistente a venenos, vulnerável a lâminas.'
  },
  'Anão': {
    reino: 'Multíscio', origem: 'Vila das minas', particular: 'Toque de midas',
    bonus: { hp: 0, mp: 20, atk: 0, def: 0 },
    altura: '1m a 1.50m', idade: 'Até 350 anos', peso: '60kg a 120kg',
    peculiaridade: 'Mestre em joias/armas, +6 mineração/forja (Ferreiro). +4 com machados/martelos (Combatente). Alquimista ganha resistência a veneno/paralisia e +6 em poções. Vulnerável a bloqueio/controle.'
  },
  'Humano': {
    reino: 'Multíscio', origem: 'Cidade e castelo de mortalya', particular: 'Monarca',
    bonus: { hp: 15, mp: 0, atk: 0, def: 0 },
    altura: '90cm a 2m', idade: 'Até 105 anos', peso: '45kg a 220kg',
    peculiaridade: 'Pode se transformar em vampiro, lobisomem, morto-vivo, fantasma ou espectro. +2 em testes de morte. Vulnerável a ataques mágicos, psíquicos e espirituais. Imune a orquídea fênix.'
  },
  'Grifo': {
    reino: 'Arché', origem: 'Floresta das fadas', particular: 'Mestre do céu',
    bonus: { hp: 0, mp: 0, atk: 5, def: 0 },
    altura: '2m a 5m', idade: 'Até 800 anos', peso: '100kg a 600kg',
    peculiaridade: '+4 em ataques físicos aéreos (variante hipogrifo dá +5 de dano direto). Imune a ar arcano, resistente a água, vulnerável a fogo/armas de fogo/projéteis.'
  },
  'Quimera': {
    reino: 'Multíscio', origem: 'Cidadela dos esquecidos', particular: 'Não tem',
    bonus: { hp: 15, mp: 20, atk: 5, def: 10 },
    altura: '2m a 5m', idade: 'Até 700 anos', peso: '110kg a 600kg',
    peculiaridade: 'Escolhe 3 perícias adicionais na criação (total de 13). 5 de INT fixa. Mutante (+5 dano) ou Amaldiçoada (resiste a sagrado, +4 físico, vulnerável a elementos, imune a espiritual).'
  }
};

export const classesOficiais = {
  'Arqueiro(a)': {
    habilidades: 'Tiro duplo, projeteis modificados, visão remota e resistência a magia.',
    equipamento: 'Arco de madeira Lv1 e Aljava (com 6 flechas de aço).',
    categorias: { arma: 'Média', armadura: 'Leve', escudo: 'Místico', armadilha: 'Leve' },
    estirpes: [
      { nome: 'Mercenário', desc: 'Cresceu entre ladrões e assassinos. Ganha 25% de desconto no mercado dos corvos.' },
      { nome: 'Caçador', desc: 'Conhece todos os monstros e criaturas. Acesso liberado a bestiários.' },
      { nome: 'Selvagem', desc: 'Ganha +25% de dano extra em combates realizados em ambientes naturais.' }
    ]
  },
  'Aventureiro(a)': {
    habilidades: 'Fator de cura, resistência física, agilidade e resistência metabólica.',
    equipamento: 'Kit do aventureiro e Adaga enferrujada.',
    categorias: { arma: 'Leve', armadura: 'Média', escudo: 'Leve', armadilha: 'Leve' },
    estirpes: [
      { nome: 'Andarilho', desc: 'Viajou pelos 9 reinos. Ganha a habilidade inata de linguagem universal.' },
      { nome: 'Burguês', desc: 'Cresceu na nobreza. Ganha 1 pecúnia adicional em qualquer venda efetuada.' },
      { nome: 'Cartografo', desc: 'Bênção de Azimute. Excelente orientação espacial, nunca erra destinos.' }
    ]
  },
  'Bárbaro(a)': {
    habilidades: 'Força aprimorada, resistência a magia, resistência a paralisia e resistência física.',
    equipamento: 'Clava de ferro-esmeralda e Armadura de ferro.',
    categorias: { arma: 'Grande', armadura: 'Média', escudo: 'Leve', armadilha: 'Leve' },
    estirpes: [
      { nome: 'Viking', desc: 'Sempre que engaja em combate, ganha +50% de resistência física e mágica.' },
      { nome: 'Berserk', desc: 'Com a fúria ativa, torna-se indestrutível durante 1 rodada inteira.' },
      { nome: 'Selvagem', desc: 'Sede de sangue: quando sofre dano, seu ataque aumenta em +2 até o fim da luta.' }
    ]
  },
  'Cavaleiro(a)': {
    habilidades: 'Autocontrole, pacto de domador, lorde e resistência à magia.',
    equipamento: 'Kit de sobrevivência e Escudo de aço.',
    categorias: { arma: 'Média', armadura: 'Pesada', escudo: 'Médio', armadilha: 'Leve' },
    estirpes: [
      { nome: 'Cruzado', desc: 'Bênção do deus Hélyon: torna-se imune a magias das trevas e infernais.' },
      { nome: 'Templário', desc: 'Bênção de Aura Lux: qualquer ataque com armas sagradas causa dano dobrado.' },
      { nome: 'Real', desc: 'Possui acesso livre e autoridade para entrar em qualquer castelo ou forte.' }
    ]
  },
  'Ranger': {
    habilidades: 'Velocidade aprimorada, agilidade, pacto de domador e Resistência física.',
    equipamento: 'Kit de sobrevivência e Adaga enferrujada.',
    categorias: { arma: 'Média', armadura: 'Média', escudo: 'Leve', armadilha: 'Leve' },
    estirpes: [
      { nome: 'Batedor', desc: 'Corajoso e forte. Pode assumir a liderança em batalhas para guiar aliados.' },
      { nome: 'Rastreador', desc: 'Membro da guilda. Ganha modificador extra de +5 em testes de rastreamento.' },
      { nome: 'Especialista', desc: 'Acesso total a manuais avançados de armas, itens e equipamentos.' }
    ]
  },
  'Viking': {
    habilidades: 'Reflexos avançados, golpe giratório, fator de cura e resistência física.',
    equipamento: 'Lábris e Armadura de ferro.',
    categorias: { arma: 'Grande', armadura: 'Média', escudo: 'Médio', armadilha: 'Média' },
    estirpes: [
      { nome: 'Guerreiro', desc: 'Treinado para guerra. Adiciona +2 de modificador extra em ataques com armas.' },
      { nome: 'Sobrevivente', desc: 'Ganha bônus de +5 em testes voltados a cura e sobrevivência.' },
      { nome: 'Bárbaro', desc: 'Ganha +2 de modificador fixo em qualquer tipo de ataque direto.' }
    ]
  },
  'Assassino(a)': {
    habilidades: 'Arte da furtividade, Reflexos avançados, Adaptação(imune a venenos), Visão absoluta.',
    equipamento: 'Espada Crystal-Red e 1 Poção de disfarce.',
    categorias: { arma: 'Exótica', armadura: 'Média', escudo: 'Místico', armadilha: 'Média' },
    estirpes: [
      { nome: 'Sombrio', desc: 'Consegue se ocultar totalmente nas sombras e esconder até dois aliados consigo.' },
      { nome: 'Sanguinário', desc: 'Ganha o dobro de experiência (2x XP) ao dar o golpe de misericórdia em alvos.' },
      { nome: 'Nobre', desc: 'Ganha moedas em dobro em contratos e missões voltadas a eliminar alvos.' }
    ]
  },
  'Pistoleiro(a)': {
    habilidades: 'Atirador, tiro duplo, visão remota e projeteis modificados.',
    equipamento: 'Arma Fire Bee e 1 caixa de bala (com 8 balas).',
    categorias: { arma: 'Grande', armadura: 'Média', escudo: 'Leve', armadilha: 'Leve' },
    estirpes: [
      { nome: 'Pirata', desc: 'Ganha modificador fixo de +3 em combates empunhando armas de lâmina.' },
      { nome: 'Caçador', desc: 'Ganha +3 de ataque a distâncias maiores que 8m e +3 adicionais em rastrear.' },
      { nome: 'Combatente', desc: 'Foco puro. Ganha modificador permanente de +4 em testes de pontaria.' }
    ]
  },
  'Artesão': {
    habilidades: 'Força aprimorada, avaliação rank S, autodidata e materialização.',
    equipamento: 'Armadura de aço e 3 Diamantes.',
    categorias: { arma: 'Leve', armadura: 'Grande', escudo: 'Leve', armadilha: 'Exótica' },
    estirpes: [
      { nome: 'Joalheiro', desc: 'Perito na arte de pedras. Ganha a perícia extra Joalheiro como treinada.' },
      { nome: 'Carpinteiro', desc: 'Perito em madeira. Ganha a perícia extra Carpinteiro como treinada.' },
      { nome: 'Alfaiate', desc: 'Perito em tecidos. Ganha a perícia extra Alfaiate como treinada.' }
    ]
  },
  'Alquimista': {
    habilidades: 'Tecelão de poções e Lxs, manipulação de toxinas, avaliação rank S e fator de cura.',
    equipamento: 'Kit de alquimia e Diário de campo.',
    categorias: { arma: 'Exótica', armadura: 'Leve', escudo: 'Místico', armadilha: 'Leve' },
    estirpes: [
      { nome: 'Químico', desc: 'Ganha modificador extra de +5 na criação de poções, Lxs e outras substâncias.' },
      { nome: 'Curandeiro', desc: 'Uso de ervas. Ganha modificador extra de +5 em testes aplicados a curar.' },
      { nome: 'Arcano', desc: 'Foco rúnico. Ganha +5 no uso de runas, selos e sigilos para conjurar feitiços.' }
    ]
  },
  'Cientista': {
    habilidades: 'Avaliação rank S, autodidata, materialização e manipulação de toxinas.',
    equipamento: 'Kit de alquimia e 3 ácidos sulfúricos.',
    categorias: { arma: 'Exótica', armadura: 'Média', escudo: 'Místico', armadilha: 'Exótica' },
    estirpes: [
      { nome: 'Tecnológico', desc: 'Ganha modificador extra de +5 em testes de reparo e conserto de aparelhos.' },
      { nome: 'Naturalista', desc: 'Ganha +5 em testes de criação de poções, Lxs e manipulação de toxinas.' },
      { nome: 'Louco', desc: 'Criador de quimeras. Ganha +4 em testes de quimerismo e é imune a perda de razão.' }
    ]
  },
  'Ferreiro': {
    habilidades: 'Resistência física, avaliação rank S, perito em armaduras e perito em armas.',
    equipamento: 'Armadura de aço e Marreta de cristal.',
    categorias: { arma: 'Exótica', armadura: 'Pesada', escudo: 'Grande', armadilha: 'Pesada' },
    estirpes: [
      { nome: 'Metalúrgico', desc: 'Ganha +5 de modificador extra na criação de maquinários, peças e estruturas.' },
      { nome: 'Forjador', desc: 'Forja avançada de armas. Ganha modificador de +5 em criação de equipamentos.' },
      { nome: 'Geólogo', desc: 'Ganha 1 pecúnia extra na venda de gemas/metais. Compra minérios pela metade do preço.' }
    ]
  },
  'Bardo(a)': {
    habilidades: 'Audiocinese, confusão, hipnose e carismático.',
    equipamento: 'Armadura de seda e Banjo de acácia.',
    categorias: { arma: 'Leve', armadura: 'Leve', escudo: 'Leve', armadilha: 'Mística' },
    estirpes: [
      { nome: 'Duque', desc: 'Filho de nobre. Pode adentrar qualquer castelo ou fortaleza sem impedimentos.' },
      { nome: 'Beija-flor', desc: 'Encanto natural. Adiciona modificador extra de +5 em testes de sedução.' },
      { nome: 'Tenor', desc: 'Voz penetrante. Adiciona modificador de +5 em testes de hipnose e controle.' }
    ]
  },
  'Cartógrafo(a)': {
    habilidades: 'Autocontrole, Linguagem universal, visão absoluta e Memória avançada.',
    equipamento: 'Armadura de Aço e Diário de campo.',
    categorias: { arma: 'Leve', armadura: 'Grande', escudo: 'Místico', armadilha: 'Místico' },
    estirpes: [
      { nome: 'Aventureiro', desc: 'Possui um mascote cartógrafo que lhe auxilia no mapeamento de masmorras.' },
      { nome: 'Atlas', desc: 'Cresceu nos papiros. Acesso total a atlas geográficos e cartas náuticas.' },
      { nome: 'Geógrafo', desc: 'Tem a habilidade de ler e desvendar segredos ocultos em qualquer mapa.' }
    ]
  },
  'Diplomata': {
    habilidades: 'Carismático, autodidata, autocontrole e linguagem universal.',
    equipamento: 'Armadura de cristal e Mochila M.',
    categorias: { arma: 'Leve', armadura: 'Grande', escudo: 'Místico', armadilha: 'Mística' },
    estirpes: [
      { nome: 'Lorde', desc: 'Ganha modificador extra de +5 em negociações e acordos com a nobreza.' },
      { nome: 'Líder', desc: 'Liderança bestial. Ganha modificador permanente de +6 em testes de liderança.' },
      { nome: 'Pacifista', desc: 'Consegue induzir criaturas em conflito de nível inferior ao seu ao sono.' }
    ]
  },
  'Feiticeiro(a)': {
    habilidades: 'Feitiçaria, magia, resistência a magia e tecelão de feitiços.',
    equipamento: 'Kit de ritual e 3 Frascos de sangue de deuses.',
    categorias: { arma: 'Leve', armadura: 'Leve', escudo: 'Místico', armadilha: 'Mística' },
    estirpes: [
      { nome: 'Elemental', desc: 'Ganha modificador extra de +6 ao conjurar magias e feitiços elementais.' },
      { nome: 'Infernal', desc: 'Ganha modificador extra de +6 ao conjurar feitiços e maldições do caos.' },
      { nome: 'Arcano', desc: 'Ganha modificador de +6 ao conjurar magias sagradas e divinas.' }
    ]
  },
  'Mago(a)': {
    habilidades: 'Criação de portais, magia, mimetismo e tecelão de poções e Lxs.',
    equipamento: 'Cajado pequeno Lv3 e 1 Poção de cura Lv1.',
    categorias: { arma: 'Média', armadura: 'Média', escudo: 'Místico', armadilha: 'Mística' },
    estirpes: [
      { nome: 'Elemental', desc: 'Ganha um familiar espírito da natureza pertencente ao reino arché.' },
      { nome: 'Arcano', desc: 'Ganha duas bênçãos divinas da divindade a qual presta sua fé.' },
      { nome: 'Dragoniano', desc: 'Ganha auxílio de um familiar dragão e pode conjurar o sopro elemental dele.' }
    ]
  },
  'Druida': {
    habilidades: 'Campo de nivelamento, cura, metamorfose e resistência à magia.',
    equipamento: 'Galho de jucá e 1 poção de mana Lv1.',
    categorias: { arma: 'Média', armadura: 'Média', escudo: 'Místico', armadilha: 'Mística' },
    estirpes: [
      { nome: 'Selvagem', desc: 'Metamorfose perfeita: não sofre reduções em sua Razão ao transmutar-se.' },
      { nome: 'Arcano', desc: 'Possui um familiar e ganha duas perícias extras treinadas na criação.' },
      { nome: 'Especialista', desc: 'Ganha +4 em testes de cura e manipulação/uso de poções e Lxs.' }
    ]
  },
  'Clérigo': {
    habilidades: 'Clarividência, cura pela fé, ressureição e resistência a paralisia.',
    equipamento: 'Cajado pequeno Lv3 e 2 poções de cura Lv3.',
    categorias: { arma: 'Leve', armadura: 'Leve', escudo: 'Místico', armadilha: 'Mística' },
    estirpes: [
      { nome: 'Divina', desc: 'Fé pura. Ganha +6 ao canalizar magia divina, de luz ou espiritual.' },
      { nome: 'Benevolente', desc: 'Presta devoção à deusa Aura Lux, ganhando duas bênçãos dela.' },
      { nome: 'Piedoso', desc: 'Exterminador de espectros. +6 em magia divina e +5 de dano com armas sagradas.' }
    ]
  },
  'Curandeiro(a)': {
    habilidades: 'Fator de cura, cura, manipulação de toxinas e tecelão de poções e Lxs.',
    equipamento: '4 Pomadas de dente-de-leão e 2 Poções de regeneração.',
    categorias: { arma: 'Leve', armadura: 'Leve', escudo: 'Místico', armadilha: 'Mística' },
    estirpes: [
      { nome: 'Divino', desc: 'Magia divina curativa. Ganha modificador de +8 em magias de cura.' },
      { nome: 'Homeopata', desc: 'Ganha +6 em testes de cura e na confecção de poções orgânicas e Lxs.' },
      { nome: 'Especialista', desc: 'Tratamento físico e mágico. Ganha +5 em cura e testes de resistência à morte.' }
    ]
  },
  'Monge(a)': {
    habilidades: 'Artes marciais, golpe giratório, agilidade e reflexos avançados.',
    equipamento: 'Galho de jucá e 2 Poções de luz do dia.',
    categorias: { arma: 'Média', armadura: 'Leve', escudo: 'Místico', armadilha: 'Mística' },
    estirpes: [
      { nome: 'Divino', desc: 'Treinado no templo. Adquire imunidade permanente a magias de treva e inferno.' },
      { nome: 'Justo', desc: 'Bênção de Sayron: pode anular feitiços e habilidades de controle de oponentes.' },
      { nome: 'Sábio', desc: 'Estudioso de combate. Adquire a perícia extra Lutador como treinada.' }
    ]
  },
  'Paladino(a)': {
    habilidades: 'Fator de cura, resistência física, reflexos avançados e resistência à magia.',
    equipamento: 'Espada de Aço-diamante Lv1 e Armadura de aço Lv0.',
    categorias: { arma: 'Grande', armadura: 'Pesada', escudo: 'Grande', armadilha: 'Mística' },
    estirpes: [
      { nome: 'Divino', desc: 'Combate sagrado. Qualquer ataque com armas sagradas causa dano em dobro.' },
      { nome: 'Combatente', desc: 'Ganha modificador extra de +4 em ataque, porém sofre -4 de penalidade em DEF.' },
      { nome: 'Cavaleiro', desc: 'Possui uma montaria nobre e ganha a perícia Cavalgar como treinada.' }
    ]
  },
  'Templário(a)': {
    habilidades: 'Cura, agilidade, resistência física e resistência à magia.',
    equipamento: 'Lâmina do sol Lv1 e Armadura de aço Lv0.',
    categorias: { arma: 'Grande', armadura: 'Pesada', escudo: 'Pesado', armadilha: 'Mística' },
    estirpes: [
      { nome: 'Sagrada', desc: 'Sacerdócio puro. Adquire a perícia extra Sacerdote como treinada.' },
      { nome: 'Cruzado', desc: 'Ganha sigilos rúnicos. Adquire imunidade permanente a danos de elemento espiritual.' },
      { nome: 'Cavaleiro', desc: 'Mensageiro. Adquire uma montaria e ganha a perícia Cavalgar como treinada.' }
    ]
  }
};

export const subclassesOficiais = {
  'Combatente': {
    desc: 'Especialista em combate direto e linha de frente. Ganha +20 pontos de defesa permanente.',
    magias: 'Aprender 4 magias de defensiva ou aprimoramento.',
    itens: 10,
    resistencias: 'Armas brancas, lâminas, controle e bloqueio.',
    fraquezas: 'Ataques mágicos.',
    atributos: { FOR: 3, CON: 2 },
    plantas: 3, receitas: 2,
    bonusDef: 20, bonusAmb: 0
  },
  'Escória': {
    desc: 'Astutos e sorrateiros. Ganha bônus extra de +2 pontos de ambição permanente.',
    magias: 'Aprender 6 magias de ofensiva ou controle.',
    itens: 9,
    resistencias: 'Armas de fogo, projéteis e arremesso.',
    fraquezas: 'Ataques psíquicos.',
    atributos: { DES: 3, AGL: 2 },
    plantas: 2, receitas: 3,
    bonusDef: 0, bonusAmb: 2
  },
  'Construtor': {
    desc: 'Mestre da criação. Tem acesso livre ao almanaque de equipamentos.',
    magias: 'Aprender 16 magias de criação, encantamento, recuperação ou aprimoramento.',
    itens: 7,
    resistencias: 'Magias elementais e arcana.',
    fraquezas: 'Controle e ataques psíquicos.',
    atributos: { DES: 2, INT: 3 },
    plantas: 5, receitas: 5,
    bonusDef: 0, bonusAmb: 0
  },
  'Sábio': {
    desc: 'Focado em conhecimento. Tem acesso livre ao bestiário e atlas.',
    magias: 'Aprender 12 magias de recuperação, bloqueio, defensiva ou aprimoramento.',
    itens: 8,
    resistencias: 'Ataques psíquicos e controle.',
    fraquezas: 'Ataques espirituais.',
    atributos: { INT: 2, SAB: 3 },
    plantas: 4, receitas: 4,
    bonusDef: 0, bonusAmb: 0
  },
  'Mística(o)': {
    desc: 'Presta devoção divina. Escolha de deidade obrigatória para determinar afinidades.',
    magias: 'Aprender magias divinas e sagradas.',
    itens: 8,
    resistencias: 'Controle mental, possessões.',
    fraquezas: 'Ataques físicos pesados.',
    atributos: { ESP: 3, CAR: 2 },
    plantas: 3, receitas: 3,
    bonusDef: 0, bonusAmb: 0, deidadeObrigatoria: true
  },
  'Medcastro': {
    desc: 'Curandeiro ritualístico. Deidade obrigatória para determinar atributos mágicos.',
    magias: 'Aprender magias de cura e ressurreição.',
    itens: 8,
    resistencias: 'Doenças, venenos e fadiga.',
    fraquezas: 'Armas de longo alcance.',
    atributos: { CON: 3, ESP: 2 },
    plantas: 5, receitas: 4,
    bonusDef: 0, bonusAmb: 0, deidadeObrigatoria: true
  },
  'Inventor': {
    desc: 'Desenvolvedor tecnológico. Ganha bônus de combate e rolagem de 1D20 de atributos extras.',
    magias: 'Aprender magias tecnológicas e de aprimoramento.',
    itens: 10,
    resistencias: 'Calor extremo, eletricidade.',
    fraquezas: 'Ferro-negro e trevas.',
    atributos: { INT: 3, DES: 2 },
    plantas: 4, receitas: 6,
    bonusDef: 0, bonusAmb: 0, extraAttrRoll: true
  },
  'Rastreador': {
    desc: 'Explorador bestial. Ganha bônus de sobrevivência e rolagem de 1D20 de atributos extras.',
    magias: 'Aprender magias de localização e controle animal.',
    itens: 9,
    resistencias: 'Frio, rigores climáticos.',
    fraquezas: 'Ambientes fechados/claustrofóbicos.',
    atributos: { SAB: 3, AGL: 2 },
    plantas: 6, receitas: 3,
    bonusDef: 0, bonusAmb: 0, extraAttrRoll: true
  },
  'Arcanista': {
    desc: 'Conjurador puro de energia. Escolha de deidade obrigatória.',
    magias: 'Aprender magias arcanas, portais e transmutação.',
    itens: 7,
    resistencias: 'Dano arcano direto.',
    fraquezas: 'Armas de metal dianstênio.',
    atributos: { ESP: 3, INT: 2 },
    plantas: 3, receitas: 5,
    bonusDef: 0, bonusAmb: 0, deidadeObrigatoria: true
  }
};

export const guildasOficiais = {
  'Aurora de ouro': {
    especializacao: 'Aventureiros',
    funcao: 'Treino e apoio de aventureiros.',
    bonus: { hp: 15, mp: 0, atk: 0, def: 0 },
    label: '+15 HP/RP'
  },
  'Lágrima esmeralda': {
    especializacao: 'Mercadores',
    funcao: 'Compra, venda e troca de mercadorias em todos os mercados.',
    bonus: { hp: 15, mp: 0, atk: 0, def: 0 },
    label: '+15 HP/RP'
  },
  'Corvos': {
    especializacao: 'Especialistas',
    funcao: 'Explorar ruínas e masmorras para recuperar relíquias.',
    bonus: { hp: 0, mp: 0, atk: 0, def: 10 },
    label: '+10 DEF'
  },
  'Olho de águia': {
    especializacao: 'Mensageiros',
    funcao: 'Recuperar, transportar e coletar informações nos 9 reinos.',
    bonus: { hp: 0, mp: 0, atk: 0, def: 10 },
    label: '+10 DEF'
  },
  'Escarlate': {
    especializacao: 'Caçadores',
    funcao: 'Rastrear, caçar e exterminar monstros e feras.',
    bonus: { hp: 0, mp: 0, atk: 5, def: 0 },
    label: '+5 ATK'
  },
  'Sussurro da noite': {
    especializacao: 'Assassinos',
    funcao: 'Contratos e caça a alvos específicos.',
    bonus: { hp: 0, mp: 0, atk: 5, def: 0 },
    label: '+5 ATK'
  },
  'Lua de prata': {
    especializacao: 'Ocultistas',
    funcao: 'Busca de magias antigas e desenvolvimento de novos feitiços.',
    bonus: { hp: 0, mp: 20, atk: 0, def: 0 },
    label: '+20 MP/EP'
  },
  'Ternumbra': {
    especializacao: 'Alquimistas',
    funcao: 'Pesquisa de poções, elixires, plantas e objetos alquímicos.',
    bonus: { hp: 0, mp: 20, atk: 0, def: 0 },
    label: '+20 MP/EP'
  }
};

export const talentosOficiais = [
  { id: 'Audácia', desc: 'Impulso audaz. +2 modificador de ataque.', reqLabel: 'Enfrentar 3+ inimigos simultaneamente.' },
  { id: 'Altruísta', desc: 'Doador. +3 modificador em ajudar aliados.', reqLabel: 'Doar 5 pecúnias de platina a necessitados.' },
  { id: 'Astuto', desc: 'Sorrateiro. +3 em roubo, disfarce e blefe.', reqLabel: 'Usar aliado como isca ou roubar para ajudá-lo.' },
  { id: 'Alto', desc: '+3 em observação e alcançar lugares altos. Passar em locais pequenos dá -3.', reqLabel: 'Ter mais de 1.80m de altura e não ser Baixinho.', check: (c) => parseFloat(c.conceito.altura) > 1.80 },
  { id: 'Benevolente', desc: 'Status elevado. +15 pontos de HP/RP permanente.', reqLabel: 'Salvar aliado da morte ou doar 5 pecúnias de ouro.' },
  { id: 'Bondoso', desc: 'Cura sagrada. +4 em testes/magias de cura ou consertos.', reqLabel: 'Receber dano no lugar de um aliado em combate.' },
  { id: 'Bênção', desc: 'Proteção cósmica. Imunidade completa a maldições.', reqLabel: 'Obter benção de um deus em campanha.' },
  { id: 'Corajoso', desc: '+1 em intimidar. Imune a fugir de batalhas.', reqLabel: 'Nunca fugir de um combate ao ser intimidado.' },
  { id: 'Carismático', desc: 'Atração natural. +3 em testes de carisma.', reqLabel: 'Exige CAR >= 17.', check: (c) => c.atributosBase.CAR >= 17 }
];

export const defeitosOficiais = [
  { id: 'Ambição', desc: 'Negar-se a dividir espólios com equipe. Não compartilha informações.', reqLabel: 'Esconder itens de companheiros.' },
  { id: 'Azar', desc: 'Levar 25% de dano causado ao alvo toda vez que ataca.', reqLabel: 'Tirar 5 valores "1" no dado em jogo.' },
  { id: 'Baixinho', desc: 'Precisa de ajuda em lugares altos.', reqLabel: 'Ser menor que 1.50m e não ser de raça pequena.', check: (c) => parseFloat(c.conceito.altura) < 1.50 },
  { id: 'Bobão', desc: 'Se Razão cai de 6, esquece temporariamente magias/perícias.', reqLabel: 'Zerar os pontos de Razão.' },
  { id: 'Brutamonte', desc: 'Ataca aliado de forma inconsciente a cada rodada. Dano duplo de itens.', reqLabel: 'Exige FOR >= 20.', check: (c) => c.atributosBase.FOR >= 20 },
  { id: 'Covarde', desc: 'Ganha -3 em testes de resistência contra magias de controle.', reqLabel: 'Fugir de batalha já iniciada.' },
  { id: 'Desastrado', desc: 'Ganha 1d10x5 de dano se falha em testes de destreza.', reqLabel: 'Tirar cinco valores "1" ou "2" em testes de DES.' },
  { id: 'Desnutrido', desc: 'Se Fome > 6, ganha Fraqueza e não pode efetuar ataques.', reqLabel: 'Ficar com 10 de fome.' },
  { id: 'Fraqueza', desc: 'Sofre vulnerabilidade elemental da espécie.', reqLabel: 'Ter vulnerabilidade de espécie.' },
  { id: 'Franzino', desc: 'Corpo frágil. Perde 25% de poder de ataque.', reqLabel: 'Exige CON <= 5.', check: (c) => c.atributosBase.CON <= 5 },
  { id: 'Feiura', desc: 'Ganha -5 em sedução, persuasão e flerte.', reqLabel: 'Exige CON entre 1 e 5.', check: (c) => c.atributosBase.CON <= 5 },
  { id: 'Fracote', desc: 'Ganha -1 de modificador em ataques e testes de força.', reqLabel: 'Exige FOR <= 5.', check: (c) => c.atributosBase.FOR <= 5 },
  { id: 'Festeiro', desc: 'Duração de debuff "bêbado" dobrada.', reqLabel: 'Iniciar quest sob efeito de álcool.' },
  { id: 'Glutão', desc: 'Recusa-se a dividir comida e água.', reqLabel: 'Deixar companheiro sofrer fome/sede.' },
  { id: 'Impiedoso', desc: 'Não nega finalizar inimigo mesmo danificando aliado.', reqLabel: 'Matar companheiro.' },
  { id: 'Lerdo', desc: 'Ganha -1 em testes de defesa e fuga.', reqLabel: 'Exige AGL <= 5.', check: (c) => c.atributosBase.AGL <= 5 },
  { id: 'Mão leve', desc: 'Obrigado a roubar itens inúteis. Ganha +1 em testes de roubo.', reqLabel: 'Roubar item de NPC.' },
  { id: 'Malvadoso', desc: 'Sempre discorda da equipe.', reqLabel: 'Exige CAR <= 5.', check: (c) => c.atributosBase.CAR <= 5 },
  { id: 'Medroso', desc: 'Ganha -3 de ataque e foge ao primeiro dano sofrido.', reqLabel: 'Fugir de embate com oponentes.' },
  { id: 'Mão furada', desc: 'Ganha -1 em testes de procurar ou agarrar itens.', reqLabel: 'Exige DES <= 5.', check: (c) => c.atributosBase.DES <= 5 },
  { id: 'Preguiçoso', desc: 'Se falha em vontade no turno, perde 3 ações.', reqLabel: 'Exige ESP <= 5.', check: (c) => c.atributosBase.ESP <= 5 },
  { id: 'Simplório(a)', desc: 'Ganha -3 em pesquisas, aprendizagem e conhecimento.', reqLabel: 'Exige INT <= 5.', check: (c) => c.atributosBase.INT <= 5 },
  { id: 'Teimoso', desc: 'Não evita maldições ou armadilhas.', reqLabel: 'Exige INT <= 8 e SAB <= 8.', check: (c) => c.atributosBase.INT <= 8 && c.atributosBase.SAB <= 8 },
  { id: 'Uva passa', desc: 'Se Sede > 6, ganha Fadiga Extrema e não pode efetuar defesas.', reqLabel: 'Ficar com 10 de sede.' }
];

export const obterRanksPorNivel = (nivel) => {
  let combate = { nome: 'Iniciante', bonusDef: 0 };
  if (nivel >= 5 && nivel <= 10) combate = { nome: 'Recruta', bonusDef: 20 };
  else if (nivel >= 11 && nivel <= 20) combate = { nome: 'Sobrevivente', bonusDef: 40 };
  else if (nivel >= 21 && nivel <= 30) combate = { nome: 'Combatente', bonusDef: 60 };
  else if (nivel >= 31 && nivel <= 40) combate = { nome: 'Gladiador', bonusDef: 80 };
  else if (nivel >= 41 && nivel <= 50) combate = { nome: 'Especialista', bonusDef: 100 };
  else if (nivel >= 51 && nivel <= 60) combate = { nome: 'Duque', bonusDef: 120 };
  else if (nivel >= 61 && nivel <= 80) combate = { nome: 'Rei', bonusDef: 140 };
  else if (nivel >= 81 && nivel <= 99) combate = { nome: 'Imperador', bonusDef: 160 };
  else if (nivel >= 100) combate = { nome: 'Deus', bonusDef: 180 };

  let ameaca = { nome: 'Dócil', bonusAtk: 0 };
  if (nivel >= 5 && nivel <= 10) ameaca = { nome: 'Normally', bonusAtk: 15 };
  else if (nivel >= 11 && nivel <= 20) ameaca = { nome: 'Fúria', bonusAtk: 30 };
  else if (nivel >= 21 && nivel <= 30) ameaca = { nome: 'Predador', bonusAtk: 45 };
  else if (nivel >= 31 && nivel <= 40) ameaca = { nome: 'Terror', bonusAtk: 60 };
  else if (nivel >= 41 && nivel <= 50) ameaca = { nome: 'Catástrofe', bonusAtk: 75 };
  else if (nivel >= 51 && nivel <= 60) ameaca = { nome: 'Calamidade', bonusAtk: 90 };
  else if (nivel >= 61 && nivel <= 80) ameaca = { nome: 'Pesadelo', bonusAtk: 105 };
  else if (nivel >= 81 && nivel <= 99) ameaca = { nome: 'Mistério', bonusAtk: 120 };
  else if (nivel >= 100) ameaca = { nome: 'Primordial', bonusAtk: 135 };

  let guilda = { nome: 'Rank G', bonusHp: 0 };
  if (nivel >= 5 && nivel <= 10) guilda = { nome: 'Rank F', bonusHp: 30 };
  else if (nivel >= 11 && nivel <= 20) guilda = { nome: 'Rank E', bonusHp: 60 };
  else if (nivel >= 21 && nivel <= 35) guilda = { nome: 'Rank D', bonusHp: 90 };
  else if (nivel >= 36 && nivel <= 55) guilda = { nome: 'Rank C', bonusHp: 120 };
  else if (nivel >= 56 && nivel <= 69) guilda = { nome: 'Rank B', bonusHp: 150 };
  else if (nivel >= 70 && nivel <= 99) guilda = { nome: 'Rank A', bonusHp: 180 };
  else if (nivel >= 100) guilda = { nome: 'Rank S', bonusHp: 210 };

  let magia = { nome: 'Iniciante', bonusMp: 0, maxMagicLvl: 0 };
  if (nivel >= 6 && nivel <= 10) magia = { nome: 'Aprendiz', bonusMp: 25, maxMagicLvl: 2 };
  else if (nivel >= 11 && nivel <= 20) magia = { nome: 'Especialista', bonusMp: 50, maxMagicLvl: 5 };
  else if (nivel >= 21 && nivel <= 35) magia = { nome: 'Mestre', bonusMp: 75, maxMagicLvl: 8 };
  else if (nivel >= 36 && nivel <= 50) magia = { nome: 'Grão-Mestre', bonusMp: 100, maxMagicLvl: 11 };
  else if (nivel >= 51 && nivel <= 60) magia = { nome: 'Duque', bonusMp: 125, maxMagicLvl: 13 };
  else if (nivel >= 61 && nivel <= 70) magia = { nome: 'Arquiduque', bonusMp: 150, maxMagicLvl: 15 };
  else if (nivel >= 71 && nivel <= 84) magia = { nome: 'Rei', bonusMp: 175, maxMagicLvl: 17 };
  else if (nivel >= 85 && nivel <= 99) magia = { nome: 'Imperador', bonusMp: 200, maxMagicLvl: 19 };
  else if (nivel >= 100) magia = { nome: 'Deus', bonusMp: 225, maxMagicLvl: 20 };

  return { combate, ameaca, guilda, magia };
};

export const calcularCargaMaxima = (forca, especieKey) => {
  let slots = Math.floor(forca / 2);
  if (especieKey === 'Ciclope') {
    slots += 5;
  }
  return slots;
};

export const calcularAtributosDerivados = (atributosBase) => {
  const FOR = atributosBase.FOR || 10;
  const DES = atributosBase.DES || 10;
  const CON = atributosBase.CON || 10;
  const INT = atributosBase.INT || 10;
  const SAB = atributosBase.SAB || 10;
  const CAR = atributosBase.CAR || 10;
  const AGL = atributosBase.AGL || 10;
  const ESP = atributosBase.ESP || 10;

  return {
    razao: Math.floor((SAB + INT) / 2),
    ambicao: Math.floor((CAR + ESP) / 2),
    carga: Math.floor((CON + FOR) / 2),
    velocidade: Math.floor((DES + AGL) / 2),
  };
};

export const obterBonusDeRaca = (macro, especie) => {
  const esp = especiesDetalhes[especie] || {};
  const bonus = esp.bonus || { hp: 0, mp: 0, atk: 0, def: 0 };
  const atletismo = macro === 'Bestial' ? 4 : 0;
  return {
    hp: bonus.hp || 0,
    mp: bonus.mp || 0,
    atk: bonus.atk || 0,
    def: bonus.def || 0,
    atletismo
  };
};
