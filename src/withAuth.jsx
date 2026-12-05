import { Navigate } from "react-router-dom";
import { getToken } from "./Autenticacao";

const withAuth = (Component) => {
  const AuthRoute = () => {
    // se nao tiver um token valido retorna pra tela de login novamente
    const isAuth = getToken() ? true : false;
    if (isAuth) {
      return <Component />;
    } else {
      return <Navigate to="/login" />;
    }
  };

  return AuthRoute;
};

export default withAuth;