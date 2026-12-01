
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './visualizarSalaStyle.css';

export default function VisualizarSala() {
    const navigate = useNavigate();
    const location = useLocation();

    const reserva = location.state?.reserva;

    const usuario = JSON.parse(
        localStorage.getItem('usuario') || '{}'
    );

    const nomeUsuario =
        usuario.nome ||
        usuario.Nome ||
        usuario.name ||
        'Usuário';

    if (!reserva) {
        return (
            <div className="visualizar-sala-page dashboard-container">
                <main className="main-content">
                    <div className="dashboard-content">
                        <h2>Reserva não encontrada.</h2>

                        <button
                            className="btn-detalhes-reserva"
                            onClick={() => navigate('/inicio')}
                        >
                            Voltar ao início
                        </button>
                    </div>
                </main>
            </div>
        );
    }

    const nomeSala =
        reserva.nomeSala || reserva.NomeSala || 'Sala não identificada';

    const dataInicio = reserva.dataInicio || reserva.DataInicio;
    const dataFim = reserva.dataFim || reserva.DataFim;

    const finalidade =
        reserva.finalidade || reserva.Finalidade || 'Finalidade não informada';

    const statusReserva =
        reserva.status || reserva.Status || 'Não informado';

    const agora = new Date();
    const inicio = dataInicio ? new Date(dataInicio) : null;
    const fim = dataFim ? new Date(dataFim) : null;

    const datasValidas =
        inicio &&
        fim &&
        !Number.isNaN(inicio.getTime()) &&
        !Number.isNaN(fim.getTime()) &&
        fim > inicio;

    const reservaEmUso =
        statusReserva.toLowerCase() === 'confirmada' &&
        datasValidas &&
        agora >= inicio &&
        agora <= fim;

    let progresso = 0;
    let tempoRestante = 'Não disponível';

    if (datasValidas) {
        const duracao = fim.getTime() - inicio.getTime();
        const decorrido = agora.getTime() - inicio.getTime();

        progresso = Math.min(
            100,
            Math.max(0, (decorrido / duracao) * 100)
        );

        const restante = fim.getTime() - agora.getTime();

        if (restante > 0) {
            const minutos = Math.floor(restante / 60000);
            const horas = Math.floor(minutos / 60);

            tempoRestante = `${horas}h ${minutos % 60}min`;
        } else {
            tempoRestante = 'Reserva encerrada';
        }
    }

    const formatarData = (data) => {
        if (!data) return 'Data não informada';

        const valor = new Date(data);

        return Number.isNaN(valor.getTime())
            ? 'Data inválida'
            : valor.toLocaleDateString('pt-BR');
    };

    const formatarHora = (data) => {
        if (!data) return '--:--';

        const valor = new Date(data);

        return Number.isNaN(valor.getTime())
            ? '--:--'
            : valor.toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit'
            });
    };

    return (
        <div className="visualizar-sala-page dashboard-container">

            {/* BARRA LATERAL */}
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

                    <div className="menu-item" onClick={() => navigate('/historico')}>
                        <img
                            className="menu-icon"
                            width="22"
                            height="22"
                            src="https://img.icons8.com/material-outlined/24/688596/calendar--v1.png"
                            alt="Reservas"
                        />
                        Reservas
                    </div>

                    <div className="menu-item active" onClick={() => navigate('/consultar')}>
                        <img
                            className="menu-icon"
                            width="22"
                            height="22"
                            src="https://img.icons8.com/material-outlined/24/1b89a8/door.png"
                            alt="Salas"
                        />
                        Salas
                    </div>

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

                {/* BARRA SUPERIOR */}
                <header className="topbar">

                    <div className="topbar-actions visualizar-sala-topbar-actions">

                        <div
                            className="notification-icon"
                            onClick={() => navigate('/notificacoes')}
                            title="Notificações"
                            style={{ cursor: 'pointer' }}
                        >
                            <img
                                width="22"
                                height="22"
                                src="https://img.icons8.com/material-outlined/24/1b89a8/appointment-reminders.png"
                                alt="Notificações"
                            />
                        </div>

                        <div
                            className="profile-section"
                            onClick={() => navigate('/perfil')}
                            title="Meu perfil"
                            style={{ cursor: 'pointer' }}
                        >
                            <img
                                width="28"
                                height="28"
                                src="https://img.icons8.com/material-rounded/28/1b89a8/user-male-circle.png"
                                alt="Perfil do usuário"
                            />

                            {nomeUsuario}

                            <span style={{ fontSize: '9px', marginLeft: '3px' }}>
                                ▼
                            </span>
                        </div>

                    </div>
                </header>

                {/* CONTEÚDO */}
                <div className="dashboard-content">

                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            marginBottom: '20px'
                        }}
                    >
                        <img
                            width="24"
                            height="24"
                            src="https://img.icons8.com/material-outlined/24/1b89a8/back--v1.png"
                            alt="Voltar"
                            style={{ cursor: 'pointer' }}
                            onClick={() => navigate(-1)}
                        />

                        <h1 className="page-title" style={{ margin: 0 }}>
                            {nomeSala}
                        </h1>
                    </div>

                    <div className="status-card">

                        <div className="room-details-header">

                            <div className="room-icon-box">
                                <img
                                    width="44"
                                    height="44"
                                    src="https://img.icons8.com/material-outlined/48/1b89a8/image.png"
                                    alt="Sala"
                                />
                            </div>

                            <div className="room-info-content">

                                <h2>{nomeSala}</h2>

                                <div className="status-tag">
                                    <span>
                                        {reservaEmUso ? 'Em uso' : statusReserva}
                                    </span>
                                </div>

                                <p className="subject-title">
                                    {finalidade}
                                </p>

                                <div className="meta-info">

                                    <div className="meta-item">
                                        <img
                                            width="18"
                                            height="18"
                                            src="https://img.icons8.com/material-outlined/24/1b89a8/calendar--v1.png"
                                            alt="Data"
                                        />
                                        {formatarData(dataInicio)}
                                    </div>

                                    <div className="meta-item">
                                        <img
                                            width="18"
                                            height="18"
                                            src="https://img.icons8.com/material-outlined/24/1b89a8/time.png"
                                            alt="Horário"
                                        />
                                        {formatarHora(dataInicio)} - {formatarHora(dataFim)}
                                    </div>

                                </div>
                            </div>
                        </div>

                        <div className="liberation-section">

                            <h3>Status de liberação</h3>

                            <div className="progress-bar-container">
                                <div
                                    className="progress-bar-fill"
                                    style={{ width: `${progresso}%` }}
                                />
                            </div>

                            <div className="time-remaining-row">
                                <span className="time-label">
                                    Tempo restante
                                </span>

                                <span className="time-value">
                                    {tempoRestante}
                                </span>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
