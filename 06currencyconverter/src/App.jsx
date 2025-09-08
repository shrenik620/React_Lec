
import CurrencyConverter from "./components/currency-converter";

function App() {
  return (
    <>
      <div className=" min-h-screen flex flex-col bg-gray-100 items-center justify-center">
        <div className="container">
          <CurrencyConverter />
        </div>
      </div>
    </>
  );
}

export default App;

//https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.json
