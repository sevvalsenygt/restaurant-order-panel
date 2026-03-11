const emptyForm = {
  name: "",
  price: "",
  category: "",
};

function MenuForm({
  form,
  editingId,
  savingProduct,
  onChange,
  onSubmit,
  onReset,
}) {
  return (
    <div className="card custom-card shadow-sm border-0 mb-4">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="section-title mb-0">
            {editingId ? "Ürün Düzenle" : "Yeni Ürün Ekle"}
          </h3>

          {(editingId ||
            form.name !== emptyForm.name ||
            form.price !== emptyForm.price ||
            form.category !== emptyForm.category) && (
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={onReset}
            >
              Temizle
            </button>
          )}
        </div>

        <form onSubmit={onSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Ürün Adı</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Örn: Hamburger"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Fiyat (₺)</label>
              <input
                type="number"
                className="form-control"
                name="price"
                value={form.price}
                onChange={onChange}
                placeholder="Örn: 220"
                min="1"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Kategori</label>
              <input
                type="text"
                className="form-control"
                name="category"
                value={form.category}
                onChange={onChange}
                placeholder="Örn: Burger"
              />
            </div>
          </div>

          <div className="mt-3 d-flex gap-2">
            <button
              type="submit"
              className="btn btn-dark"
              disabled={savingProduct}
            >
              {savingProduct
                ? "Kaydediliyor..."
                : editingId
                ? "Güncelle"
                : "Ürün Ekle"}
            </button>

            <button
              type="button"
              className="btn btn-outline-dark"
              onClick={onReset}
            >
              İptal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MenuForm;