import { useEffect, useState } from "react";
import { getProducts } from "../api/producto";
import { Link } from "react-router-dom";
import { useCart, type Product } from "../contexts/CartContext"; 
import "/src/assets/styles/Products.css";

export const ProductList = () => {
    const [products, setProducts] = useState<Product[]>([]);
    
    useEffect(() => {
        getProducts()
            .then((data) => {
                const mappedProducts = data.map((p: any) => ({
                    id: p.id,
                    title: p.title,
                    description: p.description,
                    category: p.category,
                    price: p.price,
                    imageSrc: p.imageUrl 
                }));
                setProducts(mappedProducts);
            })
            .catch(console.error);
    }, []);

    const { addToCar } = useCart();

    const categories = ["all", ...new Set(products.map((p) => p.category || ""))];

    const [selectedCategory, setSelectedCategory] = useState("all");
    const [minPrice, setMinPrice] = useState(""); 
    const [maxPrice, setMaxPrice] = useState(""); 

    const filteredProducts = products.filter((p) => {
        const dentroDeCategoria =
            selectedCategory === "all" || p.category === selectedCategory;

        const cumpleMin = minPrice === "" || p.price >= Number(minPrice);
        const cumpleMax = maxPrice === "" || p.price <= Number(maxPrice);

        return dentroDeCategoria && cumpleMin && cumpleMax;
    });

    return (
        <section className="container my-4">
            <h1 className="titulo">Nuestros productos</h1>
            <br />
            <br />
            <br />
            <header className="mb-4">
                <div className="filtros d-flex align-items-center justify-content-between flex-wrap mb-2">
                    <div className="d-flex align-items-center gap-2 flex-wrap">
                        <label className="texto-categoria mb-0">Categoría:</label>
                        <select
                            name="category"
                            id="category"
                            className="form-select form-select-sm w-auto"
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            value={selectedCategory}
                        >
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat === "all" ? "Todos" : cat}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="d-flex align-items-center gap-2 flex-wrap">
                        <label className="texto-categoria mb-0">Precio:</label>

                        <label htmlFor="minPrice" className="form-label mb-0">Mín</label>
                        <input
                            id="minPrice"
                            type="number"
                            className="form-control form-control-sm"
                            style={{ width: 100 }}
                            placeholder="Ej: 1000"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                        />

                        <label htmlFor="maxPrice" className="form-label mb-0">Máx</label>
                        <input
                            id="maxPrice"
                            type="number"
                            className="form-control form-control-sm"
                            style={{ width: 100 }}
                            placeholder="Ej: 50000"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                        />

                        <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => {
                                setSelectedCategory("all");
                                setMinPrice("");
                                setMaxPrice("");
                            }}
                        >
                            Restablecer
                        </button>
                    </div>
                </div>
            </header>

            <div className="row gy-4">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((p) => (
                        <div key={p.id} className="col-lg-3 col-md-6 col-12">
                            <div className="prueba">
                                <div className="xd">
                                  <img 
    src={p.imageSrc}
    className="card-img-top"
    alt={p.title}
    onError={(e) => {
        e.currentTarget.src = "https://placehold.co/200x200?text=Sin+Imagen";
    }}
/>

                                    <div className="card-body">
                                        <h5 className="card-title">{p.title}</h5>
                                        <p className="card-text">{p.description}</p>
                                        <p className="card-price">Precio: ${p.price.toLocaleString('es-CL')}</p>
                                        <div className="botones-derecha">
                                            <Link className="botonsito mb-2" to={`/products/${p.id}`}>
                                                Ver detalle
                                            </Link>
                                            <button
                                                className="botonsito mb-3 "
                                                onClick={() => addToCar(p)}
                                            >
                                                Agregar al carrito
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center mt-4">
                        <h4>No se encontraron productos con los filtros aplicados.</h4>
                    </div>
                )}
            </div>
        </section>
    );
};