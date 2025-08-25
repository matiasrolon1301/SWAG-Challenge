import { useState } from "react";
import { Product } from "../types/Product";
import "./QuoteSimulator.css";

interface QuoteSimulatorProps {
  product: Product;
}

const QuoteSimulator = ({ product }: QuoteSimulatorProps) => {
  const [companyName, setCompanyName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [discountCode, setDiscountCode] = useState("");
  const [notes, setNotes] = useState("");

  // Función para calcular precio con descuentos por volumen
  const calculatePrice = (qty: number) => {
    if (!product.priceBreaks || product.priceBreaks.length === 0) return product.basePrice * qty;

    let applicableBreak = product.priceBreaks[0];
    for (let i = 0; i < product.priceBreaks.length; i++) {
      if (qty >= product.priceBreaks[i].minQty) {
        applicableBreak = product.priceBreaks[i];
      }
    }
    return applicableBreak.price * qty;
  };

  const totalPrice = calculatePrice(quantity);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", minimumFractionDigits: 0 }).format(price);

  const handleExport = () => {
    const summary = `
      Cotización - ${product.name}
      Empresa: ${companyName}
      Email: ${contactEmail}
      Cantidad: ${quantity}
      Precio unitario: ${formatPrice(totalPrice / quantity)}
      Total: ${formatPrice(totalPrice)}
      Notas: ${notes}
    `;
    const blob = new Blob([summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Cotizacion_${product.name}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="quote-simulator container">
      <h2 className="h2">Simulador de Cotización</h2>

      {/* Datos de empresa */}
      <div className="form-section">
        <label className="form-label">Nombre de la Empresa</label>
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="form-input"
          placeholder="Ej: ACME S.A."
        />

        <label className="form-label">Email de contacto</label>
        <input
          type="email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
          className="form-input"
          placeholder="ejemplo@empresa.cl"
        />
      </div>

      {/* Selección de cantidad y descuentos */}
      <div className="form-section">
        <label className="form-label">Cantidad</label>
        <div className="quantity-selector">
          <button className="quantity-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
          <input
            type="number"
            min={1}
            max={10000}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="quantity-input"
          />
          <button className="quantity-btn" onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>

        <label className="form-label">Código de Descuento (Opcional)</label>
        <input
          type="text"
          value={discountCode}
          onChange={(e) => setDiscountCode(e.target.value)}
          className="form-input"
          placeholder="Ingrese código promocional"
        />
      </div>

      {/* Resumen de cotización */}
      <div className="quote-summary">
        <h3 className="h3">Resumen</h3>
        <p>Producto: <strong>{product.name}</strong></p>
        <p>Cantidad: <strong>{quantity}</strong></p>
        <p>Precio unitario: <strong>{formatPrice(totalPrice / quantity)}</strong></p>
        <p>Total: <strong>{formatPrice(totalPrice)}</strong></p>
      </div>

      {/* Notas y exportación */}
      <div className="form-section">
        <label className="form-label">Notas adicionales</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="form-input"
          placeholder="Ej: detalles de entrega o especificaciones"
        />
      </div>

      <div className="actions">
        <button className="btn btn-primary" onClick={handleExport}>
          Exportar Cotización
        </button>
      </div>
    </div>
  );
};

export default QuoteSimulator;
