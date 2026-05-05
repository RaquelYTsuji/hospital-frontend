import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [credenciais, setCredenciais] = useState({ login: '', senha: '' });
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    fetch('http://localhost:8080/api/usuario/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credenciais)
    })
    .then(async (res) => {
      if (!res.ok) {
        throw new Error('Usuário ou senha incorretos.');
      }
      return res.json();
    })
    .then((usuario) => {
      localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
      navigate('/dashboard'); 
    })
    .catch((err) => {
      setErro(err.message);
    });
  };

  return (
    <div style={{ maxWidth: '300px', margin: '100px auto', textAlign: 'center' }}>
      <h2>Acesso ao Sistema</h2>
      <p>Gestão de Insumos Hospitalares</p>
      
      {erro && <div style={{ color: 'red', marginBottom: '10px' }}>{erro}</div>}

      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Seu Login" 
          value={credenciais.login}
          onChange={(e) => setCredenciais({...credenciais, login: e.target.value})} 
          required 
        />
        <input 
          type="password" 
          placeholder="Sua Senha" 
          value={credenciais.senha}
          onChange={(e) => setCredenciais({...credenciais, senha: e.target.value})} 
          required 
        />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#0056b3', color: 'white', border: 'none', cursor: 'pointer' }}>
          Entrar
        </button>
      </form>
    </div>
  );
}

export default Login;