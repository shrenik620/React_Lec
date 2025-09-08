import { useContext } from "react";
// import Student from "./students";
import { SubjectContext } from "./ContextData";

export default function Subject() {
  const subject = useContext(SubjectContext);
  return (
    <>
      <h1 class="text-2xl font-bold underline bg-blue-400 px-3">
        Subject :{subject}
      </h1>
      {/* <Student /> */}
    </>
  );
}
