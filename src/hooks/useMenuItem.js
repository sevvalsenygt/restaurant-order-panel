import { useEffect, useState } from "react";
import { subscribeToMenuItems } from "../services/menuServices";

const useMenuItems = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loadingMenu, setLoadingMenu] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToMenuItems((items) => {
      setMenuItems(items);
      setLoadingMenu(false);
    });

    return () => unsubscribe();
  }, []);

  return { menuItems, loadingMenu };
};

export default useMenuItems;