import "./App.css";
import ClassComponent from "./classComponent";
import COllege from "./College";
import { SubjectContext } from "./ContextData";
import Student from "./students";
import Subject from "./subject";

export default function App() {
  return (
    <>
      <SubjectContext.Provider value="Eng">
        <h1 class=" font-bold text-2xl underline bg-green-500 px-10 py-2">
          ContextAPI
        </h1>
        <COllege />
      </SubjectContext.Provider>
    </>
  );
}
