
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

type WishlistItem = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
};

type WishlistContextType = {
  wishlistItems: WishlistItem[];
  addToWishlist: (product: WishlistItem) => void;
  removeFromWishlist: (id: number) => void;
  isWishlisted: (id: number) => boolean;
  toggleWishlist: (product: WishlistItem) => void;
};

const WishlistContext = createContext<
  WishlistContextType | undefined
>(undefined);

const WISHLIST_STORAGE_KEY = "elora-wishlist";

function isWishlistItem(item: unknown): item is WishlistItem {
  if (typeof item !== "object" || item === null) {
    return false;
  }

  const product = item as Record<string, unknown>;

  return (
    typeof product.id === "number" &&
    typeof product.name === "string" &&
    typeof product.category === "string" &&
    typeof product.price === "number" &&
    typeof product.image === "string"
  );
}

function getSavedWishlist(): WishlistItem[] {
  try {
    const savedWishlist = localStorage.getItem(
      WISHLIST_STORAGE_KEY
    );

    if (!savedWishlist) {
      return [];
    }

    const parsedWishlist: unknown = JSON.parse(savedWishlist);

    if (!Array.isArray(parsedWishlist)) {
      return [];
    }

    return parsedWishlist.filter(isWishlistItem);
  } catch {
    return [];
  }
}

function WishlistProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [wishlistItems, setWishlistItems] =
    useState<WishlistItem[]>(getSavedWishlist);

  useEffect(() => {
    localStorage.setItem(
      WISHLIST_STORAGE_KEY,
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems]);

  const addToWishlist = (product: WishlistItem) => {
    setWishlistItems((prevItems) => {
      const alreadyExists = prevItems.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        return prevItems;
      }

      return [...prevItems, product];
    });
  };

  const removeFromWishlist = (id: number) => {
    setWishlistItems((prevItems) =>
      prevItems.filter((item) => item.id !== id)
    );
  };

  const isWishlisted = (id: number) => {
    return wishlistItems.some((item) => item.id === id);
  };

  const toggleWishlist = (product: WishlistItem) => {
    if (isWishlisted(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isWishlisted,
        toggleWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used within a WishlistProvider"
    );
  }

  return context;
}

export default WishlistProvider;
