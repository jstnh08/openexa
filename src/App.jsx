import StockShower from "./components/StockShower";

function App() {
  return (
    <>
      <div className="w-full min-h-screen bg-[#07091b] px-20 py-8">
        <div className="flex flex-col gap-10">
          <div>
            <img className="h-10" src="/image copy.png" />
          </div>
          <StockShower />
        </div>
      </div>
    </>
  );
}

export default App;
