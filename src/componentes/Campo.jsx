import styled from "styled-components";

const ModeloCampo = styled.div`
  padding: 40px;
  margin: 0 auto;
  max-width: 1200px;
`;

const CampoInterno = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
`;

export function Campo({ children }) {
  return (
    <ModeloCampo>
      <CampoInterno>
        {children}
      </CampoInterno>
    </ModeloCampo>
  );
}