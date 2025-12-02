
import React, { type ChangeEvent } from 'react';
import { IoSaveOutline, IoCloseOutline, IoArrowBack, IoTrashOutline, IoAlertCircle } from 'react-icons/io5';
import type { ProductFormData } from '../../interfaces/products';
import { category } from '../../interfaces/products';
import "/src/assets/styles/Admin.css";


interface FormProductoProps {
  formData: ProductFormData;
  esEdicion: boolean;
  loading: boolean;
  error: string;
  mensaje: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onSubmit: () => void;
  onCancelar: () => void;
  onEliminar?: () => void;
}

const FormProducto: React.FC<FormProductoProps> = ({
  formData,
  esEdicion,
  loading,
  error,
  mensaje,
  onChange,
  onSubmit,
  onCancelar,
  onEliminar
}) => {

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div className="min-vh-100 p-4" style={{ backgroundColor: '#FFF5E1' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">

            <div
              className="shadow-lg p-4"
              style={{
                borderRadius: '15px',
                backgroundColor: '#FFF5E1',
                border: '2px solid #5D4037'
              }}
            >

              <div className="d-flex align-items-center gap-3 mb-4">
                <button
                  onClick={onCancelar}
                  className="btn"
                  style={{
                    border: '2px solid #5D4037',
                    color: '#5D4037',
                    fontWeight: 'bold'
                  }}
                >
                  <IoArrowBack size={22} />
                </button>

                <h1
                  className="mb-0"
                  style={{
                    color: '#5D4037',
                    fontFamily: 'Trebuchet MS, sans-serif',
                    fontSize: '2rem',
                    fontWeight: '800'
                  }}
                >
                  {esEdicion ? 'Editar Producto' : 'Nuevo Producto'}
                </h1>
              </div>

              {mensaje && (
                <div className="alert alert-success mb-4">{mensaje}</div>
              )}

              {error && (
                <div className="alert alert-danger d-flex align-items-center mb-4">
                  <IoAlertCircle size={24} className="me-2" /> {error}
                </div>
              )}

              <div className="row g-3">

                <div className="col-12">
                  <label className="fw-bold" style={{ color: '#5D4037' }}>
                    Nombre del Producto
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={onChange}
                    required
                    className="form-control"
                    style={{
                      border: '2px solid #5D4037',
                      backgroundColor: '#FFF5E1'
                    }}
                    placeholder="Ej: Cheesecake Sin Azúcar"
                  />
                </div>

                <div className="col-12">
                  <label className="fw-bold" style={{ color: '#5D4037' }}>
                    Descripción
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={onChange}
                    required
                    rows={3}
                    className="form-control"
                    style={{
                      border: '2px solid #5D4037',
                      backgroundColor: '#FFF5E1'
                    }}
                    placeholder="Describe el producto..."
                  />
                </div>

                <div className="col-12">
                  <label className="fw-bold" style={{ color: '#5D4037' }}>
                    Categoría
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={onChange}
                    required
                    className="form-select"
                    style={{
                      border: '2px solid #5D4037',
                      backgroundColor: '#FFF5E1'
                    }}
                  >
                    <option value="">Selecciona una categoría</option>
                    {category.map((cat: string) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

               <div className="col-12">
                  <label className="fw-bold" style={{ color: '#5D4037' }}>
                    Precio (CLP)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={onChange}
                    required
                    min="0"
                    className="form-control"
                    style={{
                      border: '2px solid #5D4037',
                      backgroundColor: '#FFF5E1'
                    }}
                    placeholder="Ej: 47000"
                  />
                </div>

                <div className="col-12">
                  <label className="fw-bold" style={{ color: '#5D4037' }}>
                    URL de la Imagen
                  </label>
                  <input
                    type="text"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={onChange}
                    required
                    className="form-control"
                    style={{
                      border: '2px solid #5D4037',
                      backgroundColor: '#FFF5E1'
                    }}
                    placeholder="http://localhost:8080/uploads/imagen.jpg"
                  />
                </div>

                <div className="col-12 pt-3">
                  <div className="d-flex gap-2 flex-wrap">

                    <button
                      onClick={handleSubmit}
                      disabled={loading}
                      className="btn flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                      style={{
                        backgroundColor: '#917970',
                        color: 'antiquewhite',
                        padding: '12px 30px',
                        borderRadius: '10px',
                        fontSize: '18px',
                        border: 'none'
                      }}
                    >
                      <IoSaveOutline size={22} />
                      {loading ? 'Guardando...' : esEdicion ? 'Guardar Cambios' : 'Crear Producto'}
                    </button>

                    {esEdicion && onEliminar && (
                      <button
                        type="button"
                        onClick={onEliminar}
                        className="btn d-flex align-items-center gap-2"
                        style={{
                          backgroundColor: '#b00020',
                          color: 'white',
                          padding: '12px 20px',
                          borderRadius: '10px',
                          fontSize: '18px'
                        }}
                      >
                        <IoTrashOutline size={22} />
                        Eliminar
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={onCancelar}
                      className="btn d-flex align-items-center gap-2"
                      style={{
                        backgroundColor: '#5D4037',
                        color: 'white',
                        padding: '12px 25px',
                        borderRadius: '10px',
                        fontSize: '18px'
                      }}
                    >
                      <IoCloseOutline size={22} />
                      Cancelar
                    </button>

                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default FormProducto;
