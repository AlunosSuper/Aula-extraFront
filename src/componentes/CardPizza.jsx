import styled from "styled-components";

const ModeloCard = styled.div`
  display: flex;
  flex-direction: column;
  width: 230px;
  background: #fff8f0;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0,0,0,0.3);
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.05);
  }
`;

const CardImagem = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
`;

const CardCorpo = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CardNome = styled.h2`
  font-size: 1.1rem;
  color: #8b1a00;
  margin: 0;
`;

const CardDescricao = styled.p`
  font-size: 0.82rem;
  color: #555;
  line-height: 1.4;
`;

const CardCategoria = styled.span`
  background: #ff4500;
  color: white;
  font-size: 0.7rem;
  padding: 3px 8px;
  border-radius: 20px;
  margin-right: 4px;
`;

const CardIngredientes = styled.p`
  font-size: 0.75rem;
  color: #777;
`;

const CardRodape = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
`;

const CardPreco = styled.span`
  font-size: 1.2rem;
  font-weight: bold;
  color: #8b1a00;
`;

const CardTamanho = styled.span`
  font-size: 0.78rem;
  color: #999;
`;

export function CardPizza({ imagem, nome, descricao, categorias, ingredientes, preco, tamanho }) {
  return (
    <ModeloCard>
      <CardImagem src={imagem} alt={`Pizza ${nome}`} />
      <CardCorpo>
        <CardNome>{nome}</CardNome>
        <div>
          {categorias.map(function (cat) {
            return <CardCategoria key={cat}>{cat}</CardCategoria>;
          })}
        </div>
        <CardDescricao>{descricao}</CardDescricao>
        <CardIngredientes>
          🧀 {ingredientes.join(", ")}
        </CardIngredientes>
        <CardRodape>
          <CardPreco>R$ {preco.toFixed(2)}</CardPreco>
          <CardTamanho>{tamanho}</CardTamanho>
        </CardRodape>
      </CardCorpo>
    </ModeloCard>
  );
}