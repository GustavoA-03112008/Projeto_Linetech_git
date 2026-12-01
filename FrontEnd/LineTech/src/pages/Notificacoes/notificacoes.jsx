import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../../services/api';
import '../inicio/inicioStyle.css';
import './notificacoesStyle.css';

// Formata o tempo da notificação
function formatarTempo(data) {
  if (!data) return '';

  const dataNotificacao = new Date(data);
  const agora = new Date();

  const diferenca = Math.floor(
    (agora - dataNotificacao) / 1000
  );

  if (diferenca < 60) return 'Agora mesmo';

  if (diferenca < 3600) {
    const minutos = Math.floor(diferenca / 60);
    return `Há ${minutos} min`;
  }

  if (diferenca < 86400) {
    const horas = Math.floor(diferenca / 3600);
    return `Há ${horas} hora${horas > 1 ? 's' : ''}`;
  }

  if (diferenca < 172800) return 'Ontem';

  return dataNotificacao.toLocaleDateString('pt-BR');
}

export default function Notificacoes() {
  const navigate = useNavigate();

  const [termoBusca, setTermoBusca] = useState('');
  const [filtro, setFiltro] = useState('todas');
  const [notificacoes, setNotificacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Busca os dados do usuário conectado
  const usuario = JSON.parse(
    localStorage.getItem('usuario') || '{}'
  );

  const nomeUsuario = usuario.nome || usuario.Nome || 'Usuário';

  // Busca as notificações na API
  const carregarNotificacoes = useCallback(async () => {
    try {
      setCarregando(true);

      const dados = await apiRequest('/api/Notificacoes');

      setNotificacoes(
        dados.map((item) => ({
          ...item,
          id: item.id ?? item.Id,
          titulo: item.titulo ?? item.Titulo,
          mensagem: item.mensagem ?? item.Mensagem,
          tipo: item.tipo ?? item.Tipo,
          reservaId: item.reservaId ?? item.ReservaId,
          salaId: item.salaId ?? item.SalaId,
          lida: item.lida ?? item.Lida,
          tempo: formatarTempo(
            item.dataCriacao ?? item.DataCriacao
          )
        }))
      );

    } catch (erro) {
      console.error('Erro ao carregar notificações:', erro);
      alert('Não foi possível carregar as notificações.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarNotificacoes();
  }, [carregarNotificacoes]);

  // Quantidade de notificações não lidas
  const naoLidasCount = notificacoes.filter(
    (item) => !item.lida
  ).length;

  // Filtra notificações por situação e pesquisa
  const notificacoesFiltradas = notificacoes.filter((item) => {
    const correspondeFiltro =
      filtro === 'nao-lidas' ? !item.lida : true;

    const termo = termoBusca.trim().toLowerCase();

    const correspondeBusca =
      termo === '' ||
      item.titulo.toLowerCase().includes(termo) ||
      item.mensagem.toLowerCase().includes(termo);

    return correspondeFiltro && correspondeBusca;
  });

  // Marca uma notificação como lida
  async function marcarComoLida(id) {
    try {
      await apiRequest(`/api/Notificacoes/${id}/lida`, {
        method: 'PATCH'
      });

      setNotificacoes((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, lida: true } : item
        )
      );

      return true;

    } catch (erro) {
      console.error('Erro ao marcar notificação como lida:', erro);
      alert('Não foi possível marcar a notificação como lida.');
      return false;
    }
  }

  // Marca todas as notificações como lidas
  async function marcarTodasComoLidas() {
    try {
      await apiRequest('/api/Notificacoes/marcar-todas-lidas', {
        method: 'PATCH'
      });

      setNotificacoes((prev) =>
        prev.map((item) => ({ ...item, lida: true }))
      );

    } catch (erro) {
      console.error('Erro ao marcar todas como lidas:', erro);
      alert('Não foi possível marcar todas como lidas.');
    }
  }

  // Remove uma notificação
  async function removerNotificacao(e, id) {
    e.stopPropagation();

    try {
      await apiRequest(`/api/Notificacoes/${id}`, {
        method: 'DELETE'
      });

      setNotificacoes((prev) =>
        prev.filter((item) => item.id !== id)
      );

    } catch (erro) {
      console.error('Erro ao remover notificação:', erro);
      alert('Não foi possível remover a notificação.');
    }
  }

  // Abre os detalhes da reserva relacionada à notificação
  async function handleAbrirNotificacao(item) {
    try {
      // Marca como lida antes de abrir
      if (!item.lida) {
        const marcada = await marcarComoLida(item.id);

        if (!marcada) return;
      }

      // Verifica se a notificação possui uma reserva associada
      if (item.reservaId) {
        // Busca os dados completos da reserva
        const reserva = await apiRequest(
          `/api/Reservas/${item.reservaId}`
        );

        // Abre os detalhes da reserva específica
        navigate('/detalhes', {
          state: { reserva }
        });

        return;
      }

      // Notificações sem reserva associada
      if (item.tipo === 'Manutencao') {
        navigate('/consultar');
      }

    } catch (erro) {
      console.error('Erro ao abrir detalhes da reserva:', erro);
      alert('Não foi possível abrir os detalhes desta reserva.');
    }
  }

  return (
    <div className="notificacoes-page dashboard-container">

      {/* BARRA LATERAL */}
      <aside className="sidebar">
        <div className="sidebar-menu">

          <div
            className="menu-item"
            onClick={() => navigate('/inicio')}
          >
            <img
              className="menu-icon"
              width="22"
              height="22"
              src="https://img.icons8.com/material-outlined/24/688596/home--v2.png"
              alt="Início"
            />
            Início
          </div>

          <div
            className="menu-item"
            onClick={() => navigate('/historico')}
          >
            <img
              className="menu-icon"
              width="22"
              height="22"
              src="https://img.icons8.com/material-outlined/24/688596/calendar--v1.png"
              alt="Reservas"
            />
            Reservas
          </div>

          <div
            className="menu-item"
            onClick={() => navigate('/consultar')}
          >
            <img
              className="menu-icon"
              width="22"
              height="22"
              src="https://img.icons8.com/material-outlined/24/688596/door.png"
              alt="Salas"
            />
            Salas
          </div>

          <div
            className="menu-item"
            onClick={() => navigate('/solicitacoes')}
          >
            <img
              className="menu-icon"
              width="22"
              height="22"
              src="https://img.icons8.com/material-outlined/24/688596/document--v1.png"
              alt="Solicitações"
            />
            Solicitações
          </div>

          <div
            className="menu-item"
            onClick={() => navigate('/perfil')}
          >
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

        {/* BARRA SUPERIOR */}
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
              placeholder="Buscar notificações..."
              value={termoBusca}
              onChange={(e) => setTermoBusca(e.target.value)}
            />
          </div>

          <div className="topbar-actions">

            <div
              className="profile-section"
              onClick={() => navigate('/perfil')}
              style={{ cursor: 'pointer' }}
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

          <div className="notificacoes-header">
            <div>
              <h1 className="welcome-title">Notificações</h1>

              <p className="welcome-subtitle">
                Acompanhe avisos sobre suas reservas, salas e solicitações.
              </p>
            </div>

            {naoLidasCount > 0 && (
              <button
                type="button"
                className="btn-marcar-todas"
                onClick={marcarTodasComoLidas}
              >
                Marcar todas como lidas
              </button>
            )}
          </div>

          {/* ABAS DE FILTRO */}
          <div className="notificacoes-filtros">

            <button
              type="button"
              className={`filtro-tab ${filtro === 'todas' ? 'ativo' : ''}`}
              onClick={() => setFiltro('todas')}
            >
              Todas ({notificacoes.length})
            </button>

            <button
              type="button"
              className={`filtro-tab ${filtro === 'nao-lidas' ? 'ativo' : ''}`}
              onClick={() => setFiltro('nao-lidas')}
            >
              Não lidas ({naoLidasCount})
            </button>

          </div>

          {/* LISTA DE NOTIFICAÇÕES */}
          <div className="reservas-list">

            {carregando ? (
              <p>Carregando notificações...</p>
            ) : notificacoesFiltradas.length === 0 ? (
              <p>
                {termoBusca.trim() !== ''
                  ? 'Nenhuma notificação encontrada para sua pesquisa.'
                  : filtro === 'nao-lidas'
                    ? 'Você não possui notificações não lidas.'
                    : 'Você ainda não possui notificações.'}
              </p>
            ) : (

              notificacoesFiltradas.map((item) => (
                <div
                  className={`reserva-item notificacao-item ${
                    !item.lida ? 'nao-lida' : ''
                  }`}
                  key={item.id}
                  onClick={() => handleAbrirNotificacao(item)}
                  style={{ cursor: 'pointer' }}
                >

                  <div className="reserva-info-left">

                    <div className="reserva-icon-bg">
                      <img
                        width="24"
                        height="24"
                        src="https://img.icons8.com/material-outlined/24/1b89a8/appointment-reminders--v1.png"
                        alt="Notificação"
                      />
                    </div>

                    <div className="reserva-text">

                      <h4>
                        {item.titulo}

                        {!item.lida && (
                          <span className="notificacao-badge-nova">
                            Nova
                          </span>
                        )}
                      </h4>

                      <p>
                        {item.mensagem}

                        <br />

                        <span className="notificacao-tempo">
                          {item.tempo}
                        </span>
                      </p>

                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn-remover-notificacao"
                    title="Remover notificação"
                    aria-label={`Remover notificação: ${item.titulo}`}
                    onClick={(e) => removerNotificacao(e, item.id)}
                  >
                    ✕
                  </button>

                </div>
              ))

            )}

          </div>

        </div>
      </main>
    </div>
  );
}