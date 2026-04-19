import { useRef } from "react"
import { useNavigate } from "react-router-dom"
import api from "../../services/api"
import { Container, Form, ContainerInputs, Input, InputLabel } from "./styles"
import UsersImage from "../../assets/users.png"
import Button from "../../components/Button"
import TopBackgrounds from "../../components/TopBackgrounds"
import Title from "../../components/Title"



function Home() {
  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef()

  const navigate = useNavigate()

  async function registerNewUser(params) {
    const data = await api.post("/usuarios", {
      name: inputName.current.value,
      age: inputAge.current.value,
      email: inputEmail.current.value
    })

    alert("Usuário cadastrado com sucesso!")
  }

  return (
    <Container>
      <TopBackgrounds />

      <Form>
        <Title>Cadastro de Usuário</Title>

        <ContainerInputs>
          <div>
            <InputLabel htmlFor="name">Nome <span> *</span></InputLabel>
            <Input type="text" placeholder="Nome do Usuário" ref={inputName} />
          </div>

          <div>
            <InputLabel htmlFor="age">Idade <span> *</span></InputLabel>
            <Input type="number" placeholder="Idade do Usuário" ref={inputAge} />
          </div>
        </ContainerInputs>

        <div style={{ width: "100%" }}>
          <InputLabel htmlFor="email">Email <span> *</span></InputLabel>
          <Input type="email" placeholder="Email do Usuário" ref={inputEmail} />
        </div>

        <Button type="button" onClick={registerNewUser} theme="primary">
          Cadastrar Usuário
        </Button>
      </Form>

      <Button onClick={() => navigate("/lista-de-usuarios")} >
        Ver lista de usuários
      </Button>
    </Container>
  )
}

export default Home
