import { useState } from "react";
import EmptyState from "../common/EmptyState";
import LoadingSpinner from "../common/LoadingSpinner";
import MenuCard from "./MenuCard";

function MenuList({
  menuItems,
  loadingMenu,
  onAddToCart,
  onEditProduct,
  onDeleteProduct,
}) {
  const [openCategories, setOpenCategories] = useState({});

  if (loadingMenu) {
    return <LoadingSpinner text="Menü yükleniyor..." />;
  }

  if (menuItems.length === 0) {
    return (
      <EmptyState text="Henüz ürün yok. Yukarıdaki formdan ürün ekleyebilirsin." />
    );
  }

  const groupedMenuItems = menuItems.reduce((groups, item) => {
    const category = item.category?.trim() || "Diğer";

    if (!groups[category]) {
      groups[category] = [];
    }

    groups[category].push(item);
    return groups;
  }, {});

  const sortedCategories = Object.keys(groupedMenuItems).sort((a, b) =>
    a.localeCompare(b, "tr")
  );

  const toggleCategory = (category) => {
    setOpenCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  return (
    <div className="d-flex flex-column gap-3">
      {sortedCategories.map((category) => {
        const isOpen = openCategories[category];

        return (
          <div key={category} className="menu-category-block">
            <button
              type="button"
              className="menu-category-header"
              onClick={() => toggleCategory(category)}
            >
              <div className="d-flex align-items-center gap-2">
                <span className="menu-category-arrow">
                  {isOpen ? "▾" : "▸"}
                </span>
                <span className="menu-category-title">{category}</span>
              </div>

              <span className="menu-category-count">
                {groupedMenuItems[category].length} ürün
              </span>
            </button>

            {isOpen && (
              <div className="row g-3 mt-1">
                {groupedMenuItems[category].map((item) => (
                  <div className="col-md-6" key={item.id}>
                    <MenuCard
                      item={item}
                      onAddToCart={onAddToCart}
                      onEdit={onEditProduct}
                      onDelete={onDeleteProduct}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default MenuList;