import { useAuth } from "./contexts/AuthContext";

const App = () => {
  const { user } = useAuth();
  console.log(user);
  return <div>App</div>;
};

export default App;
