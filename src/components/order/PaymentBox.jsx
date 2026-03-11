import { formatPrice } from "../../utils/currency";

function PaymentBox({
  totalItemCount,
  totalAmount,
  checkingOut,
  onCheckout,
}) {
  return (
    <>
      <hr className="my-4" />

      <div className="d-flex justify-content-between mb-2">
        <span className="text-secondary">Toplam Ürün</span>
        <span className="fw-semibold">{totalItemCount}</span>
      </div>

      <div className="d-flex justify-content-between mb-3">
        <span className="text-secondary">Genel Toplam</span>
        <span className="fw-bold fs-5">{formatPrice(totalAmount)}</span>
      </div>

      <button
        className="btn btn-success w-100"
        onClick={onCheckout}
        disabled={checkingOut}
      >
        {checkingOut ? "Ödeme Alınıyor..." : "Ödemeyi Tamamla"}
      </button>
    </>
  );
}

export default PaymentBox;