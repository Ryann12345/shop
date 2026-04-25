import { createContext, useState, useEffect } from "react";
import { apiUrl } from "../api";

const ShoppingCarContext = createContext();

const initializeLocalStorage = () => {
  const accountInLocalStorage = localStorage.getItem('account')
  const signOutInLocalStorage = localStorage.getItem('sign-out')
  let parsedAccount
  let parsedSignOut

  if (!accountInLocalStorage) {
    localStorage.setItem('account', JSON.stringify({}))
    parsedAccount = {}
  } else {
    parsedAccount = JSON.parse(accountInLocalStorage)
  }

  if (!signOutInLocalStorage) {
    localStorage.setItem('sign-out', JSON.stringify(false))
    parsedSignOut = false
  } else {
    parsedSignOut = JSON.parse(signOutInLocalStorage)
  }
}

const ShoppingCarProvider = ({ children }) => {
  const [account, setAccount] = useState({})
  const [signOut, setSignOut] = useState(false)

  const [isProductDetailOpen, setIsProductDetailOpen] = useState(false);
  const openProductDetail = () => setIsProductDetailOpen(true);
  const closeProductDetail = () => setIsProductDetailOpen(false);

  const [isCheckoutSideMenuOpen, setIsCheckoutSideMenuOpen] = useState(false);
  const openCheckoutSideMenu = () => setIsCheckoutSideMenuOpen(true);
  const closeCheckoutSideMenu = () => setIsCheckoutSideMenuOpen(false);

  const [productToShow, setProductToShow] = useState({});

  const [cartProducts, setCartProducts] = useState(() => {
    const saved = localStorage.getItem('cartProducts');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cartProducts', JSON.stringify(cartProducts));
  }, [cartProducts]);

  const [order, setOrder] = useState(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(order));
  }, [order]);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const [items, setItems] = useState(null);
  const [filteredItems, setFilteredItems] = useState(null);
  const [searchByTitle, setSearchByTitle] = useState(null);
  const [searchByCategory, setSearchByCategory] = useState(null);
  const [sortBy, setSortBy] = useState(null);
  const [loading, setLoading] = useState(true);

  const toggleFavorite = (productId) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter(id => id !== productId));
    } else {
      setFavorites([...favorites, productId]);
    }
  };

  const addToCart = (product) => {
    const existingProduct = cartProducts.find(p => p.id === product.id);
    if (existingProduct) {
      setCartProducts(cartProducts.map(p =>
        p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
      ));
    } else {
      setCartProducts([...cartProducts, { ...product, quantity: 1 }]);
    }
    openCheckoutSideMenu();
    closeProductDetail();
  };

  const removeFromCart = (productId) => {
    setCartProducts(cartProducts.filter(p => p.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartProducts(cartProducts.map(p =>
        p.id === productId ? { ...p, quantity } : p
      ));
    }
  };

  const getCartTotal = () => {
    return cartProducts.reduce((total, product) => total + (product.price * product.quantity), 0);
  };

  const getCartCount = () => {
    return cartProducts.reduce((count, product) => count + product.quantity, 0);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${apiUrl}/products`)
        const data = await response.json()
        setItems(data);
      } catch (error) {
        console.error(`Something went wrong: ${error}`);
      }
    }
    fetchData()
  }, [])

  const filteredItemsByTitle = (items, searchByTitle) => {
    if (!searchByTitle) return items;
    return items?.filter(item => item.title.toLowerCase().includes(searchByTitle.toLowerCase()))
  }

  const filteredItemsByCategory = (items, searchByCategory) => {
    if (!searchByCategory) return items;
    return items?.filter(item => item.category.toLowerCase() === searchByCategory.toLowerCase())
  }

  const sortItems = (items, sortBy) => {
    if (!sortBy) return items;
    const sortedItems = [...items];
    switch (sortBy) {
      case 'price-asc':
        return sortedItems.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sortedItems.sort((a, b) => b.price - a.price);
      case 'name':
        return sortedItems.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return items;
    }
  };

  useEffect(() => {
    if (items) {
      let result = [...items];

      if (searchByCategory) {
        result = filteredItemsByCategory(result, searchByCategory);
      }

      if (searchByTitle) {
        result = filteredItemsByTitle(result, searchByTitle);
      }

      if (sortBy) {
        result = sortItems(result, sortBy);
      }

      setFilteredItems(result);
      setLoading(false);
    }
  }, [items, searchByTitle, searchByCategory, sortBy]);

  return (
    <ShoppingCarContext.Provider
      value={{
        openProductDetail,
        closeProductDetail,
        isProductDetailOpen,
        productToShow,
        setProductToShow,
        cartProducts,
        setCartProducts,
        isCheckoutSideMenuOpen,
        openCheckoutSideMenu,
        closeCheckoutSideMenu,
        order,
        setOrder,
        items,
        setItems,
        searchByTitle,
        setSearchByTitle,
        filteredItems,
        searchByCategory,
        setSearchByCategory,
        account,
        setAccount,
        signOut,
        setSignOut,
        loading,
        setLoading,
        sortBy,
        setSortBy,
        favorites,
        toggleFavorite,
        addToCart,
        removeFromCart,
        updateQuantity,
        getCartTotal,
        getCartCount
      }}>
      {children}
    </ShoppingCarContext.Provider>
  )
}

export { ShoppingCarContext, ShoppingCarProvider, initializeLocalStorage };
