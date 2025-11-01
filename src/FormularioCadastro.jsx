import { useState, useRef, useEffect } from "react";

function FormularioCadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState("");
  const nomeRef = useRef(null);

  useEffect(() => {
    nomeRef.current.focus();
  }, []);

  function enviar(e) {
    e.preventDefault();

    if (!nome || !email || !idade) {
      alert("Preencha todos os campos antes de enviar.");
      return;
    }

    alert(`Nome: ${nome}\nEmail: ${email}\nIdade: ${idade}`);

    setNome("");
    setEmail("");
    setIdade("");
    nomeRef.current.focus();
  }

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", textAlign: "center" }}>
      <h2>Formulário de Cadastro</h2>
      <form onSubmit={enviar}>
        <div style={{ marginBottom: 10 }}>
          <label>Nome:</label>
          <input
            type="text"
            ref={nomeRef}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Idade:</label>
          <input
            type="number"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
          />
        </div>

        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default FormularioCadastro;