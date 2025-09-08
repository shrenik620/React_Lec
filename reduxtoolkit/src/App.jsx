import "./App.css";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  return (
    <>
      <h1 className=" bg-gray-400 bg-gradient-to-r">Know more about ToDos</h1>

      <AddTodo />
      <Todos />
    </>
  );
}

export default App;
