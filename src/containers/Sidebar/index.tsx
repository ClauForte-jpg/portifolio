import Avatar from '../../components/Avatar'
import Paragraph from '../../components/Paragraph'
import Title from '../../components/Title'
import { Description, ThemeButton, SidebarContainer } from './styles'

type Props = {
  changeTheme: () => void
}

const Sidebar = (props: Props) => (
  <aside>
    <SidebarContainer>
      <Avatar />
      <Title fontSize={20}>Claudia </Title>
      <Paragraph type="secondary" fontSize={16}>
        ClauForte-jpg
      </Paragraph>
      <Description type="principal" fontSize={12}>
        Full Stack Developer
      </Description>
      <ThemeButton onClick={props.changeTheme}>Trocar Tema</ThemeButton>
    </SidebarContainer>
  </aside>
)

export default Sidebar // <--- Verifique se esta linha existe!
