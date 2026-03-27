import { useEffect, useState } from "react";
import "./App.css";
 
function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nome, setNome] = useState("");
  const [busca, setBusca] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [adding, setAdding] = useState(false);
  const [erro, setErro] = useState("");
 
  useEffect(() => {
    carregarUsuarios();
  }, []);
 
  function carregarUsuarios() {
    setLoading(true);
    fetch("http://localhost:3000/usuarios")
      .then((res) => res.json())
      .then((data) => {
        setUsuarios(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }
 
  function adicionarUsuario(e) {
    e.preventDefault();
    if (!nome.trim()) {
      setErro("Por favor, insira um nome.");
      return;
    }
    setErro("");
    setAdding(true);
    fetch("http://localhost:3000/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome }),
    })
      .then((res) => res.json())
      .then(() => {
        setNome("");
        setAdding(false);
        carregarUsuarios();
      })
      .catch(() => setAdding(false));
  }
 
  function deletarUsuario(id) {
    setDeletingId(id);
    fetch(`http://localhost:3000/usuarios/${id}`, { method: "DELETE" }).then(
      () => {
        setDeletingId(null);
        carregarUsuarios();
      }
    );
  }
 
  const usuariosFiltrados = usuarios.filter((u) =>
    u.nome.toLowerCase().includes(busca.toLowerCase())
  );
 
  return (
    <div className="app-root">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="9" cy="7" r="4" fill="currentColor" opacity="0.9" />
              <circle cx="16" cy="11" r="3" fill="currentColor" opacity="0.5" />
              <path
                d="M2 21c0-3.314 3.134-6 7-6s7 2.686 7 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M16 15c2.21 0 4 1.567 4 3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          </div>
          <span className="logo-text">Usuários</span>
        </div>
        <nav className="sidebar-nav">
          <a className="nav-item active" href="#">
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
            </svg>
            Todos os usuários
          </a>
        </nav>
        <div className="sidebar-stat">
          <p className="stat-label">Total cadastrado</p>
          <p className="stat-number">{usuarios.length}</p>
        </div>
      </aside>
 
      <main className="main">
        <header className="top-header">
          <div>
            <h1 className="page-title">Sistema de Usuários</h1>
            <p className="page-subtitle">Gerencie os cadastros da plataforma</p>
          </div>
        </header>
 
        <div className="content-grid">
          <section className="card add-card">
            <h2 className="card-title">Novo usuário</h2>
            <form className="add-form" onSubmit={adicionarUsuario}>
              <div className="input-group">
                <label className="input-label" htmlFor="nome-input">
                  Nome completo
                </label>
                <input
                  id="nome-input"
                  className={`text-input ${erro ? "input-error" : ""}`}
                  type="text"
                  placeholder="Ex: Maria Silva"
                  value={nome}
                  onChange={(e) => {
                    setNome(e.target.value);
                    if (erro) setErro("");
                  }}
                  disabled={adding}
                />
                {erro && <span className="error-msg">{erro}</span>}
              </div>
              <button
                className={`btn-primary ${adding ? "btn-loading" : ""}`}
                type="submit"
                disabled={adding}
              >
                {adding ? (
                  <>
                    <span className="spinner" /> Adicionando...
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Adicionar usuário
                  </>
                )}
              </button>
            </form>
          </section>
 
          <section className="card list-card">
            <div className="list-header">
              <h2 className="card-title">Lista de usuários</h2>
              <div className="search-wrap">
                <svg className="search-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                    clipRule="evenodd"
                  />
                </svg>
                <input
                  className="search-input"
                  type="text"
                  placeholder="Buscar por nome..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                />
              </div>
            </div>
 
            {loading ? (
              <div className="loading-state">
                <div className="loading-dots">
                  <span /><span /><span />
                </div>
                <p>Carregando usuários...</p>
              </div>
            ) : usuariosFiltrados.length === 0 ? (
              <div className="empty-state">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M4 20c0-4 3.582-7 8-7s8 3 8 7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <p>{busca ? "Nenhum usuário encontrado." : "Nenhum usuário cadastrado ainda."}</p>
              </div>
            ) : (
              <div className="user-list">
                <div className="list-meta">
                  <span>
                    {usuariosFiltrados.length}{" "}
                    {usuariosFiltrados.length === 1 ? "usuário" : "usuários"}
                    {busca && " encontrado(s)"}
                  </span>
                </div>
                <ul className="user-ul">
                  {usuariosFiltrados.map((u) => (
                    <li key={u.id} className="user-item">
                      <div className="user-avatar">
                        {u.nome.charAt(0).toUpperCase()}
                      </div>
                      <div className="user-info">
                        <span className="user-name">{u.nome}</span>
                        <span className="user-id">ID #{u.id}</span>
                      </div>
                      <button
                        className={`btn-delete ${deletingId === u.id ? "btn-deleting" : ""}`}
                        onClick={() => deletarUsuario(u.id)}
                        disabled={deletingId === u.id}
                        title="Excluir usuário"
                      >
                        {deletingId === u.id ? (
                          <span className="spinner spinner-sm" />
                        ) : (
                          <svg viewBox="0 0 20 20" fill="currentColor">
                            <path
                              fillRule="evenodd"
                              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
 
export default App;