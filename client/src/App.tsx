import { useContext, useEffect, useState, type FC } from 'react'
import './App.css'
import LoginForm from './components/LoginForm'
import { Context } from './main'
import { observer } from 'mobx-react-lite'
import type { IUser } from './models/response/IUser'
import UserService from './services/UserService'

const App: FC = () => {
  const { store } = useContext(Context);
  const [users, setUsers] = useState<IUser[]>([]);

  // Когда первый раз заходим в приложение, нуно проверить авторизацию и обновить access token (это делается в checkAuth)
  useEffect(() => {
    console.log("ACCESS TOKEN", localStorage.getItem('token'));
    if(localStorage.getItem('token')) {
      store.checkAuth();
    }
  }, [])

  const getUsers = async () => {
    try {
      const response = await UserService.fetchUsers();
      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  if(store.isLoading) {
    return <div>Загрузка...</div>;
  }

  if(!store.isAuth) {
    return (
      <div>
        <LoginForm />
        <div>
          <button onClick={getUsers}>Получить пользователей</button>
        </div>
      </div>
    );
  }
  
  return (
    <div>
      <h1>{store.isAuth ? `Пользователь авторизован ${store.user.email}` : "АВТОРИЗУЙТЕСЬ"}</h1>
      <h1>{store.user.isActivated ? 'Аккаунт подтвержден на почте' : 'ПОДТВЕРДИТЕ АККАУНТ!!!'}</h1>
      <button onClick={() => store.logout()}>Выйти</button>
      <div>
        <button onClick={getUsers}>Получить пользователей</button>
      </div>
      {users.map((user) => {
        return(
          <div key={user.id}>{user.email}</div>
        )
      })}
    </div>
  )
}

export default observer(App);
