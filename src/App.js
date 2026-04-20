import './App.css';
import ProductCard from "./ProductCard";//import hiij baigaa
import App1 from "./App1";
//lab2 2026.04.09
function App() {
  return (
    <div>
      <div style={{ display: "flex", gap: "20px" }}>
      <ProductCard name="baraa 1" price="12500" /> 
      <ProductCard name="baraa 2" price="14500" />
      <ProductCard name="baraa 3" price="2500" />
    </div>
    <div>
      <br />
      <ProductCard name="prod 1" price="6500" /> <br />
      <ProductCard name="prod 2" price="12500" /> <br />
      <ProductCard name="prod 3" price="22500" /> <br />
    </div>
    <div>
      <App1 />
    </div>
    </div>
    
  );
}

export default App;
