import Titulo from "../../components/Titulo";
import Paragrafo from "../../components/Paragrafo";
import { GithubSecao } from "./styles";

const Sobre = () => (
  <section>
    <Titulo fontSize={16}>Sobre mim</Titulo>
    <Paragrafo tipo="principal">lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</Paragrafo>
    <GithubSecao>
      <img src="https://github-readme-stats.vercel.app/api?username=KledsonFerreiraFonseca&show_icons=true&theme=dracula&include_all_commits=true&count_private=true" alt="Estatísticas do GitHub"/>
      <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=KledsonFerreiraFonseca&layout=compact&langs_count=7&theme=dracula" alt="Linguagens mais usadas"/>
    </GithubSecao>
  </section>
)

export default Sobre
