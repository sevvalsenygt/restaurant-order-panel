import { formatPrice } from "../../utils/currency";

function OrderItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <div className="d-flex justify-content-between gap-3">
        <div>
          <h6 className="mb-1 fw-semibold">{item.name}</h6>
          <div className="small text-secondary">
            {formatPrice(item.price)} x {item.quantity}
          </div>
        </div>

        <div className="fw-semibold">
          {formatPrice(item.price * item.quantity)}
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mt-3">
        <div className="btn-group btn-group-sm">
          <button
            className="btn btn-outline-dark"
            onClick={() => onDecrease(item.id)}
          >
            -
          </button>

          <button className="btn btn-light" disabled>
            {item.quantity}
          </button>

          <button
            className="btn btn-outline-dark"
            onClick={() => onIncrease(item.id)}
          >
            +
          </button>
        </div>

        <button
          className="btn btn-outline-danger btn-sm"
          onClick={() => onRemove(item.id)}
        >
          Kaldır
        </button>
      </div>
    </div>
  );
}

export default OrderItem;