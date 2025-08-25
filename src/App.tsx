import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage"; // <-- nuevo
import "./App.css";
import QuoteSimulatorWrapper from "./pages/QuoteSimulatorWrapper";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
             <Route path="/quote/:id" element={<QuoteSimulatorWrapper />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
