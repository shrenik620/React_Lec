import Student from "./students";
import Subject from "./subject";

export default function ClassComponent() {
  return (
    <>
      <h1 class="text-2xl font-bold underline bg-red-500 px-3">
        ClassComponent
      </h1>
      <Student />
    </>
  );
}
