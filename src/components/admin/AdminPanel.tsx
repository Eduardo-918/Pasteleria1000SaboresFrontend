
import React, { useState, useEffect } from 'react';
import type { ChangeEvent } from 'react';
import type { Product, ProductFormData, Vista } from '../../interfaces/products';
import { ProductoApi } from '../../services/productoApi';
import ListaProductosAdmin from './ListaProductosAdmin';
import FormProducto from './FormProducto';

const AdminPanel: React.FC = () => {
  const [productos, setProductos] = useState<Product[]>([]);
  const [vista, setVista] = useState<Vista>('lista');
  const [productoSeleccionado, setProductoSeleccionado] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [mensaje, setMensaje] = useState<string>('');

  const [formData, setFormData] = useState<ProductFormData>({
    title: '',
    description: '',
    category: '',
    price: '',
    imageUrl: ''
  });

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await ProductoApi.obtenerTodos();
      setProductos(data);
    } catch (err) {
      setError('No se pudieron cargar los productos. Verifica que el backend esté corriendo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev: ProductFormData) => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: '',
      price: '',
      imageUrl: ''
    });
  };

  const handleNuevoProducto = () => {
    resetForm();
    setError('');
    setMensaje('');
    setVista('crear');
  };

  const handleEditarProducto = (producto: Product) => {
    setProductoSeleccionado(producto);
    setFormData({
      title: producto.title,
      description: producto.description,
      category: producto.category,
      price: producto.price.toString(),
      imageUrl: producto.imageUrl
    });
    setError('');
    setMensaje('');
    setVista('editar');
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    setMensaje('');

    try {
      const productoData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        price: parseInt(formData.price),
        imageUrl: formData.imageUrl
      };

      console.log('Datos a enviar:', productoData);
      console.log('Tipo de price:', typeof productoData.price);

      if (vista === 'editar' && productoSeleccionado) {
        await ProductoApi.actualizar(productoSeleccionado.id!, productoData);
        setMensaje('Producto actualizado exitosamente');
      } else {
        await ProductoApi.crear(productoData);
        setMensaje('Producto creado exitosamente');
      }

      await cargarProductos();
      setTimeout(() => {
        setVista('lista');
        setMensaje('');
        setProductoSeleccionado(null);
        resetForm();
      }, 1500);
    } catch (err) {
      console.error('Error completo:', err);
      setError(vista === 'editar' ? 'Error al actualizar el producto' : 'Error al crear el producto');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id: number) => {
    setLoading(true);
    setError('');

    try {
      await ProductoApi.eliminar(id);
      setMensaje('Producto eliminado exitosamente');
      await cargarProductos();
      setVista('lista');
      setProductoSeleccionado(null);
      setTimeout(() => setMensaje(''), 3000);
    } catch (err) {
      setError('Error al eliminar el producto');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = () => {
    setVista('lista');
    setProductoSeleccionado(null);
    resetForm();
    setError('');
    setMensaje('');
  };

  const handleEliminarDesdeForm = () => {
    if (productoSeleccionado && productoSeleccionado.id) {
      if (window.confirm(`¿Estás seguro de eliminar "${productoSeleccionado.title}"?`)) {
        handleEliminar(productoSeleccionado.id);
      }
    }
  };

  if (vista === 'lista') {
    return (
      <ListaProductosAdmin
        productos={productos}
        loading={loading}
        error={error}
        mensaje={mensaje}
        onNuevoProducto={handleNuevoProducto}
        onEditarProducto={handleEditarProducto}
        onEliminarProducto={handleEliminar}
      />
    );
  }

  return (
    <FormProducto
      formData={formData}
      esEdicion={vista === 'editar'}
      loading={loading}
      error={error}
      mensaje={mensaje}
      onChange={handleInputChange}
      onSubmit={handleSubmit}
      onCancelar={handleCancelar}
      onEliminar={vista === 'editar' ? handleEliminarDesdeForm : undefined}
    />
  );
};

export default AdminPanel;