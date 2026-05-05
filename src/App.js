import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import RegistroMovimentacao from './components/RegistroMovimentacao';
import CadastroInsumo from './components/CadastroInsumo';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cadastro" element={<RegistroMovimentacao />} />
        <Route path="/cadastro" element={<CadastroInsumo />} />
      </Routes>
    </Router>
  );
}

export default App;