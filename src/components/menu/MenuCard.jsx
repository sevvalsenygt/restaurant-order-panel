import {
  FaHamburger,
  FaPizzaSlice,
  FaCoffee,
  FaIceCream,
  FaUtensils,
} from "react-icons/fa";
import { GiMeat } from "react-icons/gi";
import ConfirmButton from "../common/ConfirmButton";
import { formatPrice } from "../../utils/currency";

import { FaShoppingCart } from "react-icons/fa";

const getCategoryIcon = (category) => {
  const cat = category?.toLowerCase();

  if (cat?.includes("burger")) return <FaHamburger />;
  if (cat?.includes("pizza")) return <FaPizzaSlice />;
  if (cat?.includes("içecek")) return <FaCoffee />;
  if (cat?.includes("tatlı")) return <FaIceCream />;
   if (cat?.includes("döner")) return <GiMeat />;

  return <FaUtensils />;
};

function MenuCard({ item, onAddToCart, onEdit, onDelete }) {
  return (
    <div className="menu-card h-100">
      <div className="d-flex justify-content-between align-items-start gap-3">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <span className="menu-icon">{getCategoryIcon(item.category)}</span>
            <h5 className="mb-0 fw-semibold">{item.name}</h5>
          </div>

          <p className="text-secondary mb-2 small">{item.category}</p>
        </div>

        <span className="price-badge">{formatPrice(item.price)}</span>
      </div>

      <div className="d-flex flex-wrap gap-2 mt-3">
        <button
          className="btn btn-primary btn-sm"
          onClick={() => onAddToCart(item)}
        >
          <FaShoppingCart size={14} />
          <span> Sepete Ekle </span>
        </button>

        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => onEdit(item)}
        >
          Düzenle
        </button>

        <ConfirmButton
          message={`"${item.name}" ürününü silmek istediğinize emin misiniz?`}
          onConfirm={() => onDelete(item.id)}
        >
          Sil
        </ConfirmButton>
      </div>
    </div>
  );
}

export default MenuCard;