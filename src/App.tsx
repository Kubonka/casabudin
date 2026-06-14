import { useEffect } from "react";
import { Button } from "./components/ui/button";
import { useNavigate } from "react-router";
import Game from "./components/game/Game";

function App() {
  const navigate = useNavigate();
  useEffect(() => {}, []);
  return (
    <div className=" flex flex-col w-full h-full justify-center align-middle gap-4 p-4">
      <Button className="w-24">New Game</Button>
      <Button className="w-24" onClick={() => navigate("/editor")}>
        Editor
      </Button>
      <Button className="w-24" onClick={() => navigate("/dominios")}>
        Juego de Dominios
      </Button>
      <Game />
    </div>
  );
}

export default App;
