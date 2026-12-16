import Avatar from "../../components/Avatar";
import Paragrafo from "../../components/Paragrafo";
import Titulo from "../../components/Titulo";

import { Descricao, BotaoTema, SidebarContainer } from "./styles";

const Sidebar = () => (
  <aside>
    <SidebarContainer>
      <Avatar/>
      <Titulo fontSize={20}>Kledson F. Fonseca</Titulo>
      <Paragrafo tipo="segundario" fontSize={14}>KledsonFerreiraFonseca</Paragrafo>
      <Descricao tipo="principal" fontSize={12}>Desenvolvedor Front-end</Descricao>
      <BotaoTema>Trocar Tema</BotaoTema>
    </SidebarContainer>
  </aside>
)

export default Sidebar;
