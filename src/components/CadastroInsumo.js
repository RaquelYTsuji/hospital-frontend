import React, { useState } from 'react';

function CadastroInsumo({ onInsumoCadastrado }) {
  const [formData, setFormData] = useState({
    nome: '',
    material: 'LATEX',
    tamanho: 'M',
    capacidade: 0,
    estoqueMinimo: 0,
    categoria: 'LUVA',
    tipo: 'Descartavel'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('http://localhost:8080/api/insumos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    }).then(() => {
      alert('Insumo cadastrado com sucesso!');
      onInsumoCadastrado(); // Atualiza a lista principal
    });
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginTop: '20px' }}>
      <h3>Cadastrar Novo Insumo</h3>
      <form onSubmit={handleSubmit}>
        <input placeholder="Nome" onChange={e => setFormData({ ...formData, nome: e.target.value })} required />
        <select onChange={e => setFormData({ ...formData, categoria: e.target.value })}>
          <option value="SERINGA">Seringa</option>
          <option value="LUVA">Luva</option>
        </select>
        <select onChange={e => setFormData({ ...formData, material: e.target.value })}>
          <option value="LATEX">Latex</option>
          <option value="NITRILICA">Nitrilica</option>
          <option value="ESTERIL">Esteril</option>
        </select>
        <select onChange={e => setFormData({ ...formData, tamanho: e.target.value })}>
          <option value="P">P</option>
          <option value="M">M</option>
          <option value="G">G</option>
        </select>
        <input type="number" placeholder="Capacidade" onChange={e => setFormData({ ...formData, capacidade: parseInt(e.target.value) })} required />
        <input type="number" placeholder="Estoque Mínimo" onChange={e => setFormData({ ...formData, estoqueMinimo: parseInt(e.target.value) })} required />
        <input placeholder="Tipo" onChange={e => setFormData({ ...formData, tipo: e.target.value })} required />
        <button type="submit">Salvar Insumo</button>
      </form>
    </div>
  );
}

export default CadastroInsumo;