
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { apiRequest } from '../../services/api';
import './historicoReservaStyle.css';

export default function HistoricoReserva() {
  const navigate = useNavigate();
  const location = useLocation();

  // Recuperar dados do usuário logado
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
  const nomeUsuario = usuario.nome || usuario.Nome || 'Usuário';

  // Identificar o perfil do usuário
  const ehGestor =
    (usuario.perfil || usuario.Perfil || '').toLowerCase() === 'gestor';

  // Definir as abas disponíveis conforme o perfil
  const abasDisponiveis = ehGestor
    ? ['Todas', 'Minhas', 'Salas']
    : ['Minhas', 'Salas'];

  const filtroInicial = location.state?.filtro || 'Minhas';

  const [filtro, setFiltro] = useState(
    abasDisponiveis.includes(filtroInicial) ? filtroInicial : 'Minhas'
  );

  const [reservas, setReservas] = useState([]);
  const [minhasReservas, setMinhasReservas] = useState([]);
  const [salas, setSalas] = useState([]);
  const [salaSelecionada, setSalaSelecionada] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  // CARREGAR RESERVAS E SALAS DA API
  useEffect(() => {
    async function carregarDados() {
      try {
        setCarregando(true);
        setErro('');

        // Buscar reservas próprias e salas
        const [minhasData, salasData] = await Promise.all([
          apiRequest('/api/Reservas/minhas'),
          apiRequest('/api/Salas'),
        ]);

        // Buscar todas as reservas somente se for Gestor
        let reservasData = [];

        if (ehGestor) {
          reservasData = await apiRequest('/api/Reservas');
        }

        setReservas(Array.isArray(reservasData) ? reservasData : []);
        setMinhasReservas(Array.isArray(minhasData) ? minhasData : []);
        setSalas(Array.isArray(salasData) ? salasData : []);

      } catch (error) {
        setErro(error.message || 'Não foi possível carregar o histórico.');
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, []);

  // ALTERAR ABA E LIMPAR SALA SELECIONADA
  function alterarFiltro(aba) {
    setFiltro(aba);
    setSalaSelecionada(null);
  }

  // DEFINIR AS RESERVAS EXIBIDAS
  const reservasExibidas =
    filtro === 'Minhas' ? minhasReservas : reservas;

  // RELACIONAR RESERVAS COM OS NOMES DAS SALAS
  const listaFiltrada = reservasExibidas
    .map((reserva) => {
      const sala = salas.find(
        (item) => item.id === reserva.salaId
      );

      return {
        ...reserva,
        nomeSala: reserva.nomeSala || sala?.nome || `Sala ${reserva.salaId}`,
      };
    })
    .sort(
      (a, b) =>
        new Date(b.dataInicio) - new Date(a.dataInicio)
    );

  // CONTAR RESERVAS DE CADA SALA
  const salasComQuantidade = salas.map((sala) => ({
    ...sala,
    quantidadeReservas: (
      ehGestor ? reservas : minhasReservas
    ).filter(
      (reserva) => reserva.salaId === sala.id
    ).length,
  }));

  // FILTRAR RESERVAS DA SALA SELECIONADA
  const reservasDaSala = listaFiltrada.filter(
    (reserva) => reserva.salaId === salaSelecionada?.id
  );

  // FORMATAR DATA
  function formatarData(data) {
    return new Date(data).toLocaleDateString('pt-BR');
  }

  // FORMATAR HORÁRIO
  function formatarHora(data) {
    return new Date(data).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  return (
    <div className="historico-reserva-page dashboard-container">

      {/* BARRA LATERAL (SIDEBAR) */}
      <aside className="sidebar">
        <div className="sidebar-menu">

          <div className="menu-item" onClick={() => navigate('/inicio')}>
            <img
              className="menu-icon"
              width="22"
              height="22"
              src="https://img.icons8.com/material-outlined/24/688596/home--v2.png"
              alt="Início"
            />
            Início
          </div>

          <div className="menu-item active" onClick={() => navigate('/historico')}>
            <img
              className="menu-icon"
              width="22"
              height="22"
              src="https://img.icons8.com/material-outlined/24/1b89a8/calendar--v1.png"
              alt="Reservas"
            />
            Reservas
          </div>

          <div className="menu-item" onClick={() => navigate('/consultar')}>
            <img
              className="menu-icon"
              width="22"
              height="22"
              src="https://img.icons8.com/material-outlined/24/688596/door.png"
              alt="Salas"
            />
            Salas
          </div>

          {/* SOLICITAÇÕES SOMENTE PARA GESTOR */}
          {ehGestor && (
            <div className="menu-item" onClick={() => navigate('/solicitacoes')}>
              <img
                className="menu-icon"
                width="22"
                height="22"
                src="https://img.icons8.com/material-outlined/24/688596/document--v1.png"
                alt="Solicitações"
              />
              Solicitações
            </div>
          )}

          <div className="menu-item" onClick={() => navigate('/perfil')}>
            <img
              className="menu-icon"
              width="22"
              height="22"
              src="https://img.icons8.com/material-outlined/24/688596/user--v1.png"
              alt="Perfil"
            />
            Perfil
          </div>

        </div>
      </aside>

      {/* ÁREA PRINCIPAL */}
      <main className="main-content">

        {/* BARRA SUPERIOR (TOPBAR) */}
        <header className="topbar">

          <div className="search-container">
            <img
              width="20"
              height="20"
              src="https://img.icons8.com/material-outlined/24/1b89a8/search--v1.png"
              alt="Buscar"
            />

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
              <img
                width="22"
                height="22"
                style={{ cursor: 'pointer' }}
                src="https://img.icons8.com/material-outlined/24/1b89a8/appointment-reminders.png"
                alt="Notificações"
              />
            </div>

            <div
              className="profile-section"
              onClick={() => navigate('/perfil')}
            >
              <img
                width="28"
                height="28"
                src="https://img.icons8.com/material-rounded/28/1b89a8/user-male-circle.png"
                alt="Usuário"
              />

              {nomeUsuario}

              <span style={{ fontSize: '9px', marginLeft: '3px' }}>
                ▼
              </span>
            </div>

          </div>
        </header>

        {/* CONTEÚDO DA PÁGINA */}
        <div className="dashboard-content">

          {/* TÍTULO COM BOTÃO VOLTAR */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '20px',
            }}
          >
            <img
              width="24"
              height="24"
              src="https://img.icons8.com/material-outlined/24/1b89a8/back--v1.png"
              alt="Voltar"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                if (filtro === 'Salas' && salaSelecionada) {
                  setSalaSelecionada(null);
                } else {
                  navigate(-1);
                }
              }}
            />

            <h1 className="page-title" style={{ margin: 0 }}>
              {filtro === 'Salas' && salaSelecionada
                ? salaSelecionada.nome
                : 'Histórico das reservas'}
            </h1>
          </div>

          {/* ABAS DE FILTRO */}
          <div className="tabs-container">
            {abasDisponiveis.map((aba) => (
              <button
                key={aba}
                type="button"
                className={`tab-button ${filtro === aba ? 'active' : ''}`}
                onClick={() => alterarFiltro(aba)}
              >
                {aba}
              </button>
            ))}
          </div>

          {/* CONTEÚDO DA ABA SALAS */}
          {filtro === 'Salas' && !salaSelecionada && (
            <div className="reservas-list">

              {!carregando && salasComQuantidade.map((sala) => (
                <div
                  className="reserva-card-item"
                  key={sala.id}
                  onClick={() => setSalaSelecionada(sala)}
                >

                  <div className="reserva-card-left">

                    <div className="reserva-icon-box">
                      <img
                        width="24"
                        height="24"
                        src="https://img.icons8.com/material-outlined/24/1b89a8/door.png"
                        alt="Sala"
                      />
                    </div>

                    <div className="reserva-card-info">

                      <h2>{sala.nome}</h2>

                      <p className="reserva-data">
                        {sala.quantidadeReservas}{' '}
                        {sala.quantidadeReservas === 1
                          ? 'reserva registrada'
                          : 'reservas registradas'}
                      </p>

                    </div>
                  </div>

                  <div className="arrow-icon">
                    {'>'}
                  </div>

                </div>
              ))}

              {!carregando && !erro && salasComQuantidade.length === 0 && (
                <div className="empty-message">
                  Nenhuma sala cadastrada.
                </div>
              )}

            </div>
          )}

          {/* CONTEÚDO DAS ABAS TODAS E MINHAS OU RESERVAS DA SALA */}
          {(filtro !== 'Salas' || salaSelecionada) && (
            <div className="reservas-list">

              {salaSelecionada && (
                <p style={{ marginBottom: '15px', color: '#688596' }}>
                  Reservas realizadas nesta sala
                </p>
              )}

              {carregando && (
                <div className="empty-message">
                  Carregando reservas...
                </div>
              )}

              {!carregando && erro && (
                <div className="empty-message">
                  {erro}
                </div>
              )}

              {!carregando && !erro && (
                (salaSelecionada ? reservasDaSala : listaFiltrada).map((item) => (
                  <div
                    className="reserva-card-item"
                    key={item.id}
                    onClick={() =>
                      navigate('/detalhes', {
                        state: { reserva: item },
                      })
                    }
                  >

                    <div className="reserva-card-left">

                      <div className="reserva-icon-box">
                        <img
                          width="24"
                          height="24"
                          src="https://img.icons8.com/material-outlined/24/1b89a8/calendar--v1.png"
                          alt="Calendário"
                        />
                      </div>

                      <div className="reserva-card-info">

                        <h2>{item.nomeSala}</h2>

                        <p className="reserva-data">
                          {formatarData(item.dataInicio)}
                          {' - '}
                          {formatarHora(item.dataInicio)}
                          {' - '}
                          {formatarHora(item.dataFim)}
                        </p>

                        <p className="reserva-atividade">
                          {item.finalidade}
                        </p>

                        <p className="reserva-data">
                          Status: {item.status}
                        </p>

                      </div>
                    </div>

                    <div className="arrow-icon">
                      {'>'}
                    </div>

                  </div>
                ))
              )}

              {!carregando && !erro &&
                (salaSelecionada ? reservasDaSala : listaFiltrada).length === 0 && (
                  <div className="empty-message">
                    Nenhuma reserva encontrada.
                  </div>
                )}

            </div>
          )}

        </div>
      </main>
    </div>
  );
}
