import React from 'react';
import { useCharacter } from '../../context/CharacterContext';

export default function Step1Conceito() {
  const { character, updateSection } = useCharacter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateSection('conceito', { [name]: value });
  };

  return (
    <div className="wizard-step animation-fade-in">
      <h3 style={{ marginBottom: '8px', color: 'var(--accent-primary)' }}>1. Conceito Inicial e Biografia</h3>
      <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
        Defina os detalhes biográficos e de identidade do seu personagem no mundo de Ariaaster.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        <div className="input-group">
          <label className="input-label" htmlFor="nome">Nome do Personagem</label>
          <input
            id="nome"
            name="nome"
            className="input-field"
            type="text"
            placeholder="Ex: Kael'thas"
            value={character.conceito.nome}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="jogador">Nome do Jogador</label>
          <input
            id="jogador"
            name="jogador"
            className="input-field"
            type="text"
            placeholder="Seu nome"
            value={character.conceito.jogador}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="titulo">Título</label>
          <input
            id="titulo"
            name="titulo"
            className="input-field"
            type="text"
            placeholder="Ex: O Destemido"
            value={character.conceito.titulo}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="reino">Reino</label>
          <input
            id="reino"
            name="reino"
            className="input-field"
            type="text"
            placeholder="Ex: Eldoria"
            value={character.conceito.reino}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="deidade">Deidade</label>
          <input
            id="deidade"
            name="deidade"
            className="input-field"
            type="text"
            placeholder="Ex: Solus (Exigido p/ Místico/Sábio...)"
            value={character.conceito.deidade}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="bencao">Bênção</label>
          <input
            id="bencao"
            name="bencao"
            className="input-field"
            type="text"
            placeholder="Ex: Proteção Divina"
            value={character.conceito.bencao}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="idade">Idade</label>
          <input
            id="idade"
            name="idade"
            className="input-field"
            type="text"
            placeholder="Ex: 24 anos"
            value={character.conceito.idade}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="altura">Altura</label>
          <input
            id="altura"
            name="altura"
            className="input-field"
            type="text"
            placeholder="Ex: 1.85m"
            value={character.conceito.altura}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="peso">Peso</label>
          <input
            id="peso"
            name="peso"
            className="input-field"
            type="text"
            placeholder="Ex: 80kg"
            value={character.conceito.peso}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="sexo">Sexo</label>
          <input
            id="sexo"
            name="sexo"
            className="input-field"
            type="text"
            placeholder="Ex: M / F / Outro"
            value={character.conceito.sexo}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="alinhamento">Alinhamento / Filosofia</label>
          <select
            id="alinhamento"
            name="alinhamento"
            className="select-field"
            value={character.conceito.alinhamento}
            onChange={handleChange}
          >
            <option value="">Selecione...</option>
            <option value="Ordem Absoluta">Ordem Absoluta</option>
            <option value="Justiça Moral">Justiça Moral</option>
            <option value="Caos Neutro">Caos Neutro</option>
            <option value="Interesse Próprio">Interesse Próprio</option>
            <option value="Caos Destrutivo">Caos Destrutivo</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
        <div className="input-group">
          <label className="input-label" htmlFor="afinidadeMagica">Afinidade Mágica</label>
          <input
            id="afinidadeMagica"
            name="afinidadeMagica"
            className="input-field"
            type="text"
            placeholder="Ex: Fogo, Ar"
            value={character.conceito.afinidadeMagica}
            onChange={handleChange}
          />
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="atributosMagicos">Atributos Mágicos</label>
          <input
            id="atributosMagicos"
            name="atributosMagicos"
            className="input-field"
            type="text"
            placeholder="Ex: Canalização Rápida"
            value={character.conceito.atributosMagicos}
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
}
