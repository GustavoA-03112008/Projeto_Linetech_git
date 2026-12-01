
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './salaLiberadaStyle.css';

export default function SalaLiberada() {
  const navigate = useNavigate();

  // Dados temporários para montar a tela.
  // Depois vamos substituir pelos dados da API.
  const [tempoRestante, setTempoRestante] = useState(98);

  const duracaoTotal = 120;
  const progresso = ((duracaoTotal - tempoRestante) / duracaoTotal) * 100;

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTempoRestante((tempo) => Math.max(0, tempo - 1));
    }, 60000);

    return () => clearInterval(intervalo);
  }, []);

  const horas = Math.floor(tempoRestante / 60);
  const minutos = tempoRestante % 60;

  return (
    <div className="sala-liberada-page dashboard-container">
      <aside className="sidebar">
        <div className="sidebar-menu">
          <div className="menu-item" onClick={() => navigate('/inicio')}>Início</div>
          <div className="menu-item" onClick={() => navigate('/historico')}>Reservas</div>
          <div className="menu-item active" onClick={() => navigate('/consultar')}>Salas</div>
          <div className="menu-item" onClick={() => navigate('/solicitacoes')}>Solicitações</div>
          <div className="menu-item" onClick={() => navigate('/perfil')}>Perfil</div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="search-container">
            <span>⌕</span>
            <input
              type="text"
              className="search-input"
              placeholder="Buscar salas, atividades..."
            />
          </div>

          <div className="topbar-actions">
            <div
              className="notification-icon"
              onClick={() => navigate('/notificacoes')}
            >
              🔔
            </div>

            <div
              className="profile-section"
              onClick={() => navigate('/perfil')}
            >
              👤 Prof. Carlos
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="sala-uso-container">
            <div className="sala-uso-header">
              <div>
                <span className="sala-uso-subtitulo">ACOMPANHAMENTO DE SALA</span>
                <h1>Sala em uso</h1>
              </div>

              <span className="status-em-uso">● Em uso</span>
            </div>

            <div className="sala-info-card">
              <h2>Sala 1.34</h2>

              <div className="sala-info-grid">
                <div>
                  <span>Atividade</span>
                  <strong>Aula de Desenvolvimento</strong>
                </div>

                <div>
                  <span>Responsável</span>
                  <strong>Prof. Carlos Silva</strong>
                </div>

                <div>
                  <span>Localização</span>
                  <strong>1º andar</strong>
                </div>

                <div>
                  <span>Capacidade</span>
                  <strong>30 pessoas</strong>
                </div>

                <div>
                  <span>Horário reservado</span>
                  <strong>10h às 12h</strong>
                </div>
              </div>
            </div>

            <div className="progresso-card">
              <div className="progresso-header">
                <h3>Tempo de utilização</h3>

                <span>
                  {horas}h {minutos.toString().padStart(2, '0')}min restantes
                </span>
              </div>

              <div className="progresso-barra">
                <div
                  className="progresso-preenchimento"
                  style={{ width: `${Math.min(100, Math.max(0, progresso))}%` }}
                />
              </div>

              <div className="progresso-horarios">
                <span>10h — Início</span>
                <span>12h — Liberação</span>
              </div>
            </div>

            <button
              className="btn-detalhes-reserva"
              onClick={() => navigate('/historico')}
            >
              Ver detalhes da reserva
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
