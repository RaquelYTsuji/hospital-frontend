import React, { useState } from 'react';

function RegistroMovimentacao({ insumos, onMovimentacaoRealizada }) {

  const [movimentacao, setMovimentacao] = useState({
    insumo: { id: '' }, quantidade: 1, finalidade: 'ENTRADA', usuario: { id: '' }
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem('usuarioLogado'));

    const payload = {
      ...movimentacao,
      usuario: { id: user.id }
    };

    fetch('http://localhost:8080/api/movimentacao', { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(res => {
        if (!res.ok) throw new Error('Erro ao processar movimentação.');
        alert('Movimentação registrada!');
        onMovimentacaoRealizada();
      })
      .catch(err => alert(err.message));
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginTop: '20px' }}>
      <h3>Registrar Movimentação</h3>
      <form onSubmit={handleSubmit}>
        <select onChange={e => setMovimentacao({ ...movimentacao, insumo: { id: parseInt(e.target.value) } })} required>
          <option value="">Selecione o Insumo</option>
          {insumos.map(item => (
            <option key={item.id} value={item.id}>{item.nome} - {item.tamanho}</option>
          ))}
        </select>

        <input type="number" min="1" placeholder="Quantidade" onChange={e => setMovimentacao({ ...movimentacao, quantidade: parseInt(e.target.value) })} required />

        <select onChange={e => setMovimentacao({ ...movimentacao, finalidade: e.target.value })}>
          <option value="ENTRADA">Entrada</option>
          <option value="SAIDA">Saida</option>
        </select>

        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}

export default RegistroMovimentacao;