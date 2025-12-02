
export const getProducts = async () => {
    const response = await fetch('http://localhost:8080/api/v1/products');
    if (!response.ok) {
        throw new Error('Error al obtener productos');
    }
    return response.json();
};

export async function getProductById(id: number) {
  const res = await fetch(`http://localhost:8080/api/v1/products/${id}`);
  if (!res.ok) throw new Error("Error al obtener producto");
  return await res.json();
}
