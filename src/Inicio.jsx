import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Campo } from './componentes/Campo.jsx';
import { Titulo } from './componentes/Titulo.jsx';
import { CardPizza } from './componentes/CardPizza.jsx';

export function Inicio() {

  const [codigos, setCodigos] = useState([]);
  const [pizzas, setPizzas] = useState({});

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function buscarPizzas() {
      setCarregando(true);
      try {
        const resposta = await axios.get('http://localhost:4000/api');
        const dados = resposta.data;
        setCodigos(Object.keys(dados));
        setPizzas(dados);
      } catch (erro) {
        setErro("Erro ao carregar o cardápio. Verifique se a API está rodando.");
        console.error(erro);
      } finally {
        setCarregando(false);
      }
    }
    buscarPizzas();
  }, []);

  if (carregando) {
    return <p style={{ color: 'white', textAlign: 'center', padding: '40px' }}>Carregando cardápio...</p>;
  }
  if (erro) {
    return <p style={{ color: 'red', textAlign: 'center', padding: '40px' }}>{erro}</p>;
  }

  return (
    <div>
      <Titulo
        nome="🍕 Cardápio de Pizzas"
        imagem="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200"
      />
      <Campo>
        {codigos.map(function (codigo) {
          return (
            <CardPizza
              key={codigo}
              imagem={pizzas[codigo].imagem}
              nome={pizzas[codigo].nome}
              descricao={pizzas[codigo].descricao}
              categorias={pizzas[codigo].categorias}
              ingredientes={pizzas[codigo].ingredientes}
              preco={pizzas[codigo].preco}
              tamanho={pizzas[codigo].tamanho}
            />
          );
        })}
      </Campo>
    </div>
  );
}