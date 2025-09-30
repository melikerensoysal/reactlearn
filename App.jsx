
import Hello from "./components/Hello";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import Clicker from "./components/Clicker";
import UserStatus from "./components/UserStatus";
import ItemList from "./components/ItemList";
import Timer from "./components/Timer";
import FocusInput from "./components/FocusInput";

function App() {
  return (
    <div>
      <Hello />
      <Greeting name="Eren" />
      <Counter />
      <Clicker />
      <UserStatus isLoggedIn={true} />
      <ItemList />
      <Timer />
      <FocusInput />
    </div>
  );
}

export default App;
