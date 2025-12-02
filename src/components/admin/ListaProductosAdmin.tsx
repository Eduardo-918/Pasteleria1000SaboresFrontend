import React from 'react';
import { IoAddCircle, IoCreateOutline, IoTrashOutline, IoAlertCircle } from 'react-icons/io5';
import type { Product } from '../../interfaces/products';
import "/src/assets/styles/Admin.css";

interface ListaProductosAdminProps {
  productos: Product[];
  loading: boolean;
  error: string;
  mensaje: string;
  onNuevoProducto: () => void;
  onEditarProducto: (producto: Product) => void;
  onEliminarProducto: (id: number) => void;
}

const ListaProductosAdmin: React.FC<ListaProductosAdminProps> = ({
  productos,
  loading,
  error,
  mensaje,
  onNuevoProducto,
  onEditarProducto,
  onEliminarProducto
}) => {
  
  const handleEliminar = (id: number, title: string) => {
    if (window.confirm(`¿Estás seguro de eliminar "${title}"?`)) {
      onEliminarProducto(id);
    }
  };

  return (
    <div
      className="admin-container"
      style={{
        backgroundColor: '#FFF5E1',
        minHeight: '100vh',
        paddingTop: '1.5rem',
        paddingBottom: '2.5rem'
      }}
    >
      <h2 className="admin-title">Gestión de Productos</h2>

      <div className="admin-card" style={{ padding: '16px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div />
          <button
            onClick={onNuevoProducto}
            className="btn-admin"
            style={{ display: 'flex', gap: 8, alignItems: 'center' }}
          >
            <IoAddCircle size={20} />
            Nuevo Producto
          </button>
        </div>

        {mensaje && <div style={{ marginBottom: 12, color: '#2e7d32', fontWeight: 700 }}>{mensaje}</div>}
        {error && (
          <div style={{ marginBottom: 12, color: '#b00020', display: 'flex', alignItems: 'center', gap: 8 }}>
            <IoAlertCircle />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: 30 }}>
            <div
              className="spinner-border"
              style={{ width: 48, height: 48, borderColor: '#5D4037' }}
              role="status"
            />
            <p style={{ color: '#5D4037', marginTop: 10 }}>Cargando productos...</p>
          </div>
        ) : productos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 30, color: '#5D4037' }}>
            <p style={{ fontSize: 18, fontWeight: 700 }}>No hay productos registrados</p>
            <p style={{ marginTop: 6 }}>Haz clic en "Nuevo Producto" para agregar uno</p>
          </div>
        ) : (
          
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '22px',
              alignItems: 'center',   
              width: '100%'
            }}
          >
            
            {productos.map((producto) => (
              <div
                key={producto.id}
                className="admin-card"
                style={{
                  display: 'flex',
                  gap: 16,
                  alignItems: 'center',
                  padding: 16,
                  width: '90%',                              
                  maxWidth: '1000px',        
                  minHeight: '160px',        
                  margin: '0 auto'
                }}
              >
                <img
                  src={producto.imageUrl}
                  alt={producto.title}
                  className="admin-img"
                  style={{ width: 130, height: 130, borderRadius: 8, objectFit: 'cover' }}
                  onError={(e) => (e.currentTarget.src = 'https://placehold.co/200x200?text=Sin+Imagen')}
                />

                <div style={{ flex: 1 }}>
                  <div className="admin-h5">{producto.title}</div>
                  <div className="admin-desc">{producto.description}</div>

                  <div style={{ marginTop: 10, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span className="admin-badge">{producto.category}</span>
                    <span className="admin-price">${producto.price.toLocaleString('es-CL')} CLP</span>
                  </div>
                </div>

                <div className="admin-actions" style={{ alignSelf: 'flex-start' }}>
                  <button
                    onClick={() => onEditarProducto(producto)}
                    className="btn-admin btn-small"
                    style={{ backgroundColor: '#5D4037', color: 'white' }}
                    title="Editar"
                  >
                    <IoCreateOutline size={18} />
                  </button>

                  <button
                    onClick={() => handleEliminar(producto.id!, producto.title)}
                    className="btn-admin btn-small"
                    style={{ backgroundColor: '#e63946', color: 'white' }}
                    title="Eliminar"
                  >
                    <IoTrashOutline size={18} />
                  </button>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default ListaProductosAdmin;
