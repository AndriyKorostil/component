import Greeting from "./components/Greeting";
import Message from "./components/Message";
import Button from "./components/Button";

function App() {
  const handleClick = () => {
    console.log("Кнопка натиснута!");
  };

  return (
    <div>
      <Greeting name="Іван" />
      <Message text="Ласкаво просимо до React!" />
      <Button onClick={handleClick} />
    </div>
  );
}

export default App;