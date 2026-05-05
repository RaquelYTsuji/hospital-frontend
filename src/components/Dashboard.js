import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CadastroInsumo from './CadastroInsumo';
import RegistroMovimentacao from './RegistroMovimentacao';

function Dashboard() {
  const [insumos, setInsumos] = useState([]);
  const [alertas, setAlertas] = useState([]);
  const [movimentacao, setMovimentacao] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const usuario = JSON.parse(localStorage.getItem('usuarioLogado'));

  useEffect(() => {
    if (!usuario) {
      navigate('/');
      return;
    }

    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      setLoading(true);
      const resInsumos = await fetch('http://localhost:8080/api/insumos');
      const dataInsumos = await resInsumos.json();
      setInsumos(dataInsumos);

      const resAlertas = await fetch('http://localhost:8080/api/insumos/alertas');
      const dataAlertas = await resAlertas.json();

      const resMovimentacao = await fetch('http://localhost:8080/api/movimentacao');
      const dataMovimentacao = await resMovimentacao.json();
      setMovimentacao(dataMovimentacao);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    } finally {
      setLoading(false);
    }
  };

  const fazerLogout = () => {
    localStorage.removeItem('usuarioLogado');
    navigate('/');
  };

  if (!usuario) return null;

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        <div>
          <h1>Hospital Control - Dashboard</h1>
          <p>Bem-vindo(a), <strong>{usuario.nome}</strong></p>
        </div>
        <button onClick={fazerLogout} style={{ padding: '10px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Sair do Sistema
        </button>
      </header>

      {alertas.length > 0 && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#fff3cd', borderLeft: '5px solid #ffc107', borderRadius: '4px' }}>
          <h3 style={{ margin: 0, color: '#856404' }}>⚠️ Atenção: Itens em Estoque Crítico</h3>
          <ul>
            {alertas.map(item => (
              <li key={item.id}>
                {item.nome} ({item.tamanho}) - Apenas <strong>{item.capacidade}</strong> unidades restantes.
              </li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
        <CadastroInsumo onInsumoCadastrado={carregarDados} />
        <RegistroMovimentacao insumos={insumos} onMovimentacaoRealizada={carregarDados} />
      </div>

      <section style={{ marginTop: '40px' }}>
        <h2>Movimentacao</h2>
        {loading ? <p>Carregando movimentação...</p> : (
          <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: '#f8f9fa' }}>
              <tr>
                <th>Nome Insumo</th>
                <th>Usuario</th>
                <th>Data</th>
                <th>Finalidade</th>
                <th>Quantidade</th>
              </tr>
            </thead>
            <tbody>
              {movimentacao.map(item => (
                <tr key={item.id} style={{'#fff5f5' : 'white' }}>
                  <td>{item.insumo.nome}</td>
                  <td>{item.usuario.nome}</td>
                  <td>{item.dataMovimentacao}</td>
                  <td>{item.finalidade}</td>
                  <td><strong>{item.quantidade}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section style={{ marginTop: '40px' }}>
        <h2>Inventário Completo</h2>
        {loading ? <p>Carregando inventário...</p> : (
          <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: '#f8f9fa' }}>
              <tr>
                <th>Nome</th>
                <th>Categoria</th>
                <th>Material</th>
                <th>Tamanho</th>
                <th>Capacidade</th>
                <th>Estoque Mínimo</th>
                <th>Tipo</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {insumos.map(item => (
                <tr key={item.id} style={{ backgroundColor: item.capacidade < item.estoqueMinimo ? '#fff5f5' : 'white' }}>
                  <td>{item.nome}</td>
                  <td>{item.categoria}</td>
                  <td>{item.material}</td>
                  <td>{item.tamanho}</td>
                  <td><strong>{item.capacidade}</strong></td>
                  <td>{item.estoqueMinimo}</td>
                  <td>{item.tipo}</td>
                  <td>
                    {item.capacidade < item.estoqueMinimo 
                      ? <span style={{ color: 'red', fontWeight: 'bold' }}>ESTOQUE BAIXO</span> 
                      : <span style={{ color: 'green' }}>NORMAL</span>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default Dashboard;