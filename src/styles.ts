import styled, { createGlobalStyle} from 'styled-components'

const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    font-family: "Inter", sans-serif;
    list-style: none;
  }

  body {
      padding-top: 80px;
      padding-bottom: 80px;
  }
`
export default EstiloGlobal


export const Container = styled.div`
  max-width: 1024px; // largura máxima do container
  width: 100%; // largura total da tela
  margin: 0 auto; // centraliza o container horizontalmente
  display: grid; // define o container como um grid
  grid-template-columns: 128px auto; // define as colunas do grid
  column-gap: 56px; // define o espaçamento entre as colunas

  @media (max-width: 768px) {
    max-width: 80%; // define a largura máxima do container para telas menores
    display: block; // exibe o container como bloco para telas menores
  }

`



