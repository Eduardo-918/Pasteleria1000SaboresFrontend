import { createContext, useState, type ReactNode, useContext } from "react";

export type Product = {
    id: number;
    title: string;
    description?: string;
    category?: string;
    price: number;
    imageSrc: string;
  };

export type CartItem = Product & {qty: number}

type CartContextType = {
  items: CartItem[];
  addToCar: (p: Product, cantidad?: number) => void; 
  removeItem: (id: number) => void;
  removeAllItem: (id: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);


export function CartProvider({children}: {children: ReactNode}){
    const [items, setItems] = useState<CartItem[]>([]);

const addToCar = (p: Product, cantidad: number = 1) => {
  setItems((prev) => {
    const exist = prev.find((e) => e.id === p.id);
    if (!exist) {
      return [...prev, { ...p, qty: cantidad }];
    } else {
      return prev.map((e) =>
        e.id === p.id ? { ...e, qty: e.qty + cantidad } : e
      );
    }
  });
};

   const removeItem = (id: number) => {
  setItems((prev) => {
    const producto = prev.find((x) => x.id === id);
    if (!producto) return prev;

    if (producto.qty === 1) {
      return prev.filter((x) => x.id !== id);
    }

    return prev.map((x) =>
      x.id === id ? { ...x, qty: x.qty - 1 } : x
    );
  });
};
    const removeAllItem = (id:number)=>{
        setItems((prev) => {
            return prev.filter((x) => x.id !== id);
        })
    };

    const clearCart = () => setItems([]);


    return(
        <CartContext.Provider
            value={{items, addToCar, removeItem, removeAllItem,clearCart}}
        >
            {children}
        </CartContext.Provider>
    );

}
export const useCart = ()=>{
    const ctx = useContext(CartContext);
    if(!ctx) throw new Error('Error en el useCart/Context');
    return ctx;
}