import EmptyState from "../common/EmptyState";
import OrderItem from "./OrderItem";
import PaymentBox from "./PaymentBox";

function OrderPanel({
  cart,
  totalAmount,
  totalItemCount,
  checkingOut,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  return (
    <div className="card custom-card shadow-sm border-0 mb-4 sticky-panel">
      <div className="card-body p-4">
        <h3 className="section-title mb-3">Aktif Sipariş</h3>

        {cart.length === 0 ? (
          <EmptyState text="Sepet boş. Menüden ürün ekleyerek sipariş oluştur." />
        ) : (
          <>
            <div className="d-flex flex-column gap-3">
              {cart.map((item) => (
                <OrderItem
                  key={item.id}
                  item={item}
                  onIncrease={onIncrease}
                  onDecrease={onDecrease}
                  onRemove={onRemove}
                />
              ))}
            </div>

            <PaymentBox
              totalItemCount={totalItemCount}
              totalAmount={totalAmount}
              checkingOut={checkingOut}
              onCheckout={onCheckout}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default OrderPanel;