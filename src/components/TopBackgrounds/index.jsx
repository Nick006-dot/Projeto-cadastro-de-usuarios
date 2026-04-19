import { TopBackground } from "./styles";
import UsersImage from "../../assets/users.png"

function TopBackgrounds() {
    return (
        <TopBackground>
            <img src={UsersImage} alt="Usuários" />
        </TopBackground>
    )
}

export default TopBackgrounds;