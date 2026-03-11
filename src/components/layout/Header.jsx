import { formatPrice } from "../../utils/currency";
import logo from "../../assets/suitable-logo.jpg";

function Header({ totalItemCount, totalAmount }) {
  return (
    <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
      <img src={logo} alt="Suitable Yemek" className="app-logo" />
      <div>
        <h1 className="fw-bold mb-1">Restoran Sipariş Paneli</h1>
      </div>

      <div className="summary-pill">
        <span className="summary-label">Aktif Sepet</span>
        <span className="summary-value">{totalItemCount} ürün</span>
        <span className="summary-divider">•</span>
        <span className="summary-value">{formatPrice(totalAmount)}</span>
      </div>
    </div>
  );
}

export default Header;