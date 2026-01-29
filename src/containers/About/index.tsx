import Title from '../../components/Title'
import Paragraph from '../../components/Paragraph'
import { GithubSection } from './styles'

const About = () => (
  <section>
    <Title fontSize={16}>About me</Title>
    <Paragraph type="principal">
      Full Stack Developer in training, with a strong foundation in Python and
      currently specializing in building modern interfaces with React and
      TypeScript. I am passionate about transforming complex logic into fluid
      user experiences and writing clean, maintainable code. My goal is to
      bridge the gap between robust back-end systems and intuitive front-end
      designs while constantly evolving with the latest industry standards.
    </Paragraph>
    <GithubSection>
      <img src="https://github-readme-stats.vercel.app/api?username=schorchi-GH&show_icons=true&theme=dracula&include_all_commits=true&count_private=true" />
      <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=schorchi-GH&layout=compact&langs_count=7&theme=dracula" />
    </GithubSection>
  </section>
)

export default About
