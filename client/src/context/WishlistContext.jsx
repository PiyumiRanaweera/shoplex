import { createContext, useContext, useState, useEffect } from "react";
import API from "../api/client";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (!user) { setWishlist([]); return; }
    API.get("/users/wishlist").then(res => setWishlist(res.data));
  }, [user]);

  const toggleWish = async (product) => {
    if (!user) return; // could redirect to /login instead
    const res = await API.post(`/users/wishlist/${product._id}`);
    setWishlist(prev => res.data.added ? [...prev, product] : prev.filter(p => p._id !== product._id));
  };

  const isWished = (productId) => wishlist.some(p => p._id === productId);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWish, isWished }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);