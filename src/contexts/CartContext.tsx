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
  addToCar: (p: Product, cantidad?: number) => void; // 👈 agregado cantidad opcional
  removeItem: (id: number) => void;
  removeAllItem: (id: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

// AHORA COMENZAMOS A DEFINIR LAS FUNCIONES Y LOS OBJETOS PREVIAMENTE DECLARADOS

export function CartProvider({children}: {children: ReactNode}){
    // Definimos primero el carrito de compra
    // que se inicializa en 0
    const [items, setItems] = useState<CartItem[]>([]);

    //Configuramos el AddToCar para añadir items al carrito;
    // ✅ addToCar ahora recibe un segundo parámetro cantidad (por defecto = 1)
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

    //Ahora debemos disminuir en 1 el carrito
    const removeItem = (id: number)=>{
        setItems((prev)=>{
            //BUSCAMOS EN EL CARRO EL PRODUCTO QUE TENGA LA MISMA ID
            const producto = prev.find((x) => x.id == id);
            //SI LA ID NO EXISTE, REVOLVEMOS EL CARRITO ORIGINAL
            if(!producto) return prev;
            //si el producto es encotrado, actualizamos la cantidad restandole 1
            if (producto.qty === 1 ){
                //Si la cantidad es 1 y restamos 1, queda en 0,
                //asi que eliminamos el producto
                return prev.filter((x) => x.id !== id);
            }
            return prev.map((x) => (x.id==id ? {...x, qty: x.qty = 1}:x))
        });
    };

    //AHORA HACEMOS LA FUNCION PARA ELIMINAR TODOS LOS PRODUCTOS DE UN MISMO ID
    const removeAllItem = (id:number)=>{
        setItems((prev) => {
            //DEVOLVEMOS LOS MISMOS PRODUCTOS QUE NO SEAN DEL ID DEL PARAMETRO
            return prev.filter((x) => x.id !== id);
        })
    };

    //DEFINIMOS LA FUNCION PARA ELIMINAR EL CARRITO DE COMPRAS POR COMPLETO
    const clearCart = () => setItems([]);

    //EN REACT DEBEMOS CONFIGURAR EL COMO SE VAN A ENTREGAR LOS OBJETOS Y FUNCIONES
    //DEL CONTEXTO CREADO

    return(
        <CartContext.Provider
            value={{items, addToCar, removeItem, removeAllItem,clearCart}}
        >
            {children}
        </CartContext.Provider>
    );

}

//ESTO ES NECESARIO PARA CREAR Y COMPARTIR EL CONTEXTO CONNFIGURADO
export const useCart = ()=>{
    const ctx = useContext(CartContext);
    //DEBEMOS MANEJAR SI EL CONTEXTO NO EXISTE
    if(!ctx) throw new Error('Error en el useCart/Context');
    return ctx;
}