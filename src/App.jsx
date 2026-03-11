import { useEffect, useMemo, useState } from "react";
import "./App.css";

import Header from "./components/layout/Header";
import PageContainer from "./components/layout/PageContainer";
import EmptyState from "./components/common/EmptyState";
import MenuForm from "./components/menu/MenuForm";
import MenuList from "./components/menu/MenuList";
import OrderPanel from "./components/order/OrderPanel";

import useMenuItems from "./hooks/useMenuItem";
import {
  createOrder,
  removeMenuItem,
  subscribeToOrders,
  addMenuItem,
  updateMenuItem,
} from "./services/menuServices";
import {
  addItemToCart,
  decreaseCartItemQuantity,
  getCartTotalAmount,
  getCartTotalItemCount,
  increaseCartItemQuantity,
  removeCartItem,
} from "./utils/orderHelpers";
import { formatPrice } from "./utils/currency";

const emptyForm = {
  name: "",
  price: "",
  category: "",
};

function App() {
  const { menuItems, loadingMenu } = useMenuItems();

  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [savingProduct, setSavingProduct] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const unsubscribeOrders = subscribeToOrders((items) => {
      setOrders(items.slice(0, 5));
    });

    return () => unsubscribeOrders();
  }, []);

  const totalAmount = useMemo(() => getCartTotalAmount(cart), [cart]);
  const totalItemCount = useMemo(() => getCartTotalItemCount(cart), [cart]);

  const showTemporaryMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const validateProductForm = () => {
    if (!form.name.trim()) {
      showTemporaryMessage("Ürün adı boş bırakılamaz.");
      return false;
    }

    if (form.price === "" || Number(form.price) <= 0) {
      showTemporaryMessage("Geçerli bir fiyat giriniz.");
      return false;
    }

    if (!form.category.trim()) {
      showTemporaryMessage("Kategori boş bırakılamaz.");
      return false;
    }

    return true;
  };

  const handleSaveProduct = async (event) => {
    event.preventDefault();

    if (!validateProductForm()) return;

    try {
      setSavingProduct(true);

      if (editingId) {
        await updateMenuItem(editingId, form);
        showTemporaryMessage("Ürün güncellendi.");
      } else {
        await addMenuItem(form);
        showTemporaryMessage("Yeni ürün eklendi.");
      }

      resetForm();
    } catch (error) {
      console.error(error);
      showTemporaryMessage("Ürün kaydedilirken hata oluştu.");
    } finally {
      setSavingProduct(false);
    }
  };

  const handleEditProduct = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name || "",
      price: item.price || "",
      category: item.category || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteProduct = async (id) => {
    try {
      await removeMenuItem(id);
      setCart((prev) => prev.filter((item) => item.id !== id));
      showTemporaryMessage("Ürün silindi.");
    } catch (error) {
      console.error(error);
      showTemporaryMessage("Ürün silinirken hata oluştu.");
    }
  };

  const handleAddToCart = (product) => {
    setCart((prev) => addItemToCart(prev, product));
  };

  const handleIncreaseQuantity = (id) => {
    setCart((prev) => increaseCartItemQuantity(prev, id));
  };

  const handleDecreaseQuantity = (id) => {
    setCart((prev) => decreaseCartItemQuantity(prev, id));
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => removeCartItem(prev, id));
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      showTemporaryMessage("Ödeme almak için sepette ürün olmalı.");
      return;
    }

    try {
      setCheckingOut(true);

      await createOrder({
        cart,
        totalAmount,
        totalItemCount,
      });

      setCart([]);
      showTemporaryMessage("Ödeme alındı ve sipariş kaydedildi.");
    } catch (error) {
      console.error(error);
      showTemporaryMessage("Sipariş kaydedilirken hata oluştu.");
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <PageContainer>
      <Header totalItemCount={totalItemCount} totalAmount={totalAmount} />

      {message && (
        <div className="alert alert-info shadow-sm border-0">{message}</div>
      )}

      <div className="row g-4">
        <div className="col-12 col-xl-8">
          <MenuForm
            form={form}
            editingId={editingId}
            savingProduct={savingProduct}
            onChange={handleInputChange}
            onSubmit={handleSaveProduct}
            onReset={resetForm}
          />

          <div className="card custom-card shadow-sm border-0">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="section-title mb-0">Menü</h3>
                <span className="badge text-bg-light px-3 py-2">
                  {menuItems.length} ürün
                </span>
              </div>

              <MenuList
                menuItems={menuItems}
                loadingMenu={loadingMenu}
                onAddToCart={handleAddToCart}
                onEditProduct={handleEditProduct}
                onDeleteProduct={handleDeleteProduct}
              />
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-4">
          <OrderPanel
            cart={cart}
            totalAmount={totalAmount}
            totalItemCount={totalItemCount}
            checkingOut={checkingOut}
            onIncrease={handleIncreaseQuantity}
            onDecrease={handleDecreaseQuantity}
            onRemove={handleRemoveFromCart}
            onCheckout={handleCheckout}
          />

          <div className="card custom-card shadow-sm border-0">
            <div className="card-body p-4">
              <h3 className="section-title mb-3">Son Siparişler</h3>

              {orders.length === 0 ? (
                <EmptyState text="Henüz ödeme alınmış sipariş bulunmuyor." />
              ) : (
                <div className="d-flex flex-column gap-3">
                  {orders.map((order, index) => (
                    <div className="order-history-item" key={order.id}>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="fw-semibold">
                          Sipariş #{orders.length - index}
                        </span>
                        <span className="badge text-bg-success">Ödendi</span>
                      </div>

                      <div className="small text-secondary mb-2">
                        {order.totalItemCount || 0} ürün
                      </div>

                      <div className="fw-bold">
                        {formatPrice(order.totalAmount || 0)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

export default App;