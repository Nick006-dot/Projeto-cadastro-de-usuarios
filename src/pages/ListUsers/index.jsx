import { useEffect } from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../../services/api"
import { Button } from "../../components/Button/styles"
import TopBackgrounds from "../../components/TopBackgrounds"
import Title from "../../components/Title"
import { CardUsers, Container, ContainerUsers, TrashIcon, AvatarUser } from "./styles"
import Trash from "../../assets/trash.svg"

function ListUsers() {

    const navigate = useNavigate()

    const [users, setUsers] = useState([])

    useEffect(() => {
        async function getUsers() {
            const data = await api.get("/usuarios")
            setUsers(data.data)
        }
        getUsers()
    }, [])

    async function deleteUsers(id) {
        await api.delete(`/usuarios/${id}`)

        const updatedUsers = users.filter(user => user.id !== id)

        setUsers(updatedUsers)
    }

    return (
        <Container>
            <TopBackgrounds />
            <Title>Listagem de Usuários</Title>
            <ContainerUsers>
                {users.map(user => (
                    <CardUsers key={user.id}>
                        <AvatarUser src={`https://api.dicebear.com/7.x/notionists/svg?seed=${user.name}`} />
                        <div>
                            <h3>{user.nome}</h3>
                            <p>{user.email}</p>
                            <p>{user.age}</p>
                        </div>
                        <TrashIcon src={Trash} alt="Icone de lixo" onClick={() => deleteUsers(user.id)} />
                    </CardUsers>
                ))}
            </ContainerUsers>
            <Button type="button" onClick={() => navigate(-1)}>
                Voltar
            </Button>
        </Container>
    )
}

export default ListUsers