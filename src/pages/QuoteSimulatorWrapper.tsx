import { useParams } from "react-router-dom";
import { products } from "../data/products";
import QuoteSimulator from "../components/QuoteSimulator";

const QuoteSimulatorWrapper = () => {
  const { id } = useParams<{ id: string }>();

  const productId = id ? parseInt(id, 10) : undefined;

  const product = products.find((p) => p.id === productId);

  if (!product) return <p>Producto no encontrado</p>;

  return <QuoteSimulator product={product} />;
};

export default QuoteSimulatorWrapper;
