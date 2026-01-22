import { useContext, useState, type FC } from "react"
import { Context } from "../main";
import { observer } from "mobx-react-lite";

const LoginForm: FC = () => {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const { store } = useContext(Context);

    return (
        <div>
            <input 
                onChange={(e) => setEmail(e.target.value)} 
                value={email}
                type="text" 
                placeholder="Email" 
            />
            <input 
                onChange={(e) => setPassword(e.target.value)} 
                value={password}
                type="text" 
                placeholder="Пароль" 
            />
            <button onClick={() => store.login(email, password)}>
                Логин
            </button>
            <button onClick={() => store.registration(email, password)}>
                Регистрация
            </button>
        </div>
    )
}

export default observer(LoginForm);