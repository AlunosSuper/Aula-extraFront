import styled from "styled-components";

const ModeloTitulo = styled.div`
  position: relative;
  height: 260px;
  overflow: hidden;
`;

const TituloImagem = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.45);
`;

const TituloTexto = styled.h1`
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  color: white;
  font-size: 2.5rem;
  font-weight: bold;
  text-align: center;
  white-space: nowrap;
  text-shadow: 2px 2px 8px rgba(0,0,0,0.8);
`;

export function Titulo({ nome, imagem }) {
  return (
    <ModeloTitulo>
      <TituloImagem src={imagem} alt="Banner do cardápio" />
      <TituloTexto>{nome}</TituloTexto>
    </ModeloTitulo>
  );
}