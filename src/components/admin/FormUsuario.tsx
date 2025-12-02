
import React from 'react';
import type { ChangeEvent } from 'react';
import { IoSaveOutline, IoCloseOutline, IoArrowBack, IoTrashOutline, IoAlertCircle } from 'react-icons/io5';
import type { UserFormData } from '../../interfaces/User';
import "/src/assets/styles/Admin.css";

interface FormUsuarioProps {
  formData: UserFormData;
  esEdicion: boolean;
  loading: boolean;
  error: string;
  mensaje: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: () => void;
  onCancelar: () => void;
  onEliminar?: () => void;
}

const FormUsuario: React.FC<FormUsuarioProps> = ({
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

  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const isAdmin = e.target.checked;
    // Crear un evento sintético para el select
    const syntheticEvent = {
      target: {
        name: 'tipoUsuario',
        value: isAdmin ? 'Admin' : 'Cliente'
      }
    } as ChangeEvent<HTMLSelectElement>;
    onChange(syntheticEvent);
  };

  return (
    <div
      style={{
        backgroundColor: '#FFF5E1',
        minHeight: '100vh',
        paddingTop: '1.5rem',
        paddingBottom: '2.5rem'
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="admin-card" style={{ padding: '2rem' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <button
                  onClick={onCancelar}
                  className="btn-admin btn-small"
                  style={{ backgroundColor: '#5D4037', color: 'white' }}
                >
                  <IoArrowBack size={24} />
                </button>
                <h2 style={{ color: '#5D4037', fontWeight: 'bold', margin: 0 }}>
                  {esEdicion ? 'Editar Usuario' : 'Nuevo Usuario'}
                </h2>
              </div>

              {mensaje && (
                <div style={{ marginBottom: 16, padding: 12, backgroundColor: '#d4edda', color: '#155724', borderRadius: 8, fontWeight: 600 }}>
                  {mensaje}
                </div>
              )}

              {error && (
                <div style={{ marginBottom: 16, padding: 12, backgroundColor: '#f8d7da', color: '#721c24', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <IoAlertCircle size={24} />
                  {error}
                </div>
              )}

                <div className="row g-3">
                
                <div className="col-md-6">
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#5D4037' }}>
                    Nombre *
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={onChange}
                    required
                    className="form-control"
                    placeholder="Ej: Juan"
                    style={{ padding: '0.75rem', fontSize: '1rem', borderColor: '#5D4037' }}
                  />
                </div>

                <div className="col-md-6">
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#5D4037' }}>
                    Apellido *
                  </label>
                  <input
                    type="text"
                    name="apellido"
                    value={formData.apellido}
                    onChange={onChange}
                    required
                    className="form-control"
                    placeholder="Ej: Pérez"
                    style={{ padding: '0.75rem', fontSize: '1rem', borderColor: '#5D4037' }}
                  />
                </div>

                <div className="col-12">
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#5D4037' }}>
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    name="correo"
                    value={formData.correo}
                    onChange={onChange}
                    required
                    className="form-control"
                    placeholder="ejemplo@correo.com"
                    style={{ padding: '0.75rem', fontSize: '1rem', borderColor: '#5D4037' }}
                  />
                </div>

                <div className="col-12">
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#5D4037' }}>
                    Contraseña {esEdicion && <span style={{ color: '#666', fontWeight: 'normal' }}>(dejar en blanco para no cambiar)</span>}
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={onChange}
                    required={!esEdicion}
                    className="form-control"
                    placeholder="********"
                    style={{ padding: '0.75rem', fontSize: '1rem', borderColor: '#5D4037' }}
                  />
                </div>

                <div className="col-md-6">
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#5D4037' }}>
                    RUT
                  </label>
                  <input
                    type="text"
                    name="rut"
                    value={formData.rut}
                    onChange={onChange}
                    className="form-control"
                    placeholder="12.345.678-9"
                    style={{ padding: '0.75rem', fontSize: '1rem', borderColor: '#5D4037' }}
                  />
                </div>

                <div className="col-md-6">
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#5D4037' }}>
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={onChange}
                    className="form-control"
                    placeholder="+56912345678"
                    style={{ padding: '0.75rem', fontSize: '1rem', borderColor: '#5D4037' }}
                  />
                </div>

                <div className="col-12">
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#5D4037' }}>
                    Dirección
                  </label>
                  <input
                    type="text"
                    name="direccion"
                    value={formData.direccion}
                    onChange={onChange}
                    className="form-control"
                    placeholder="Av. Principal 123"
                    style={{ padding: '0.75rem', fontSize: '1rem', borderColor: '#5D4037' }}
                  />
                </div>

                <div className="col-md-6">
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#5D4037' }}>
                    Fecha de Nacimiento *
                  </label>
                  <input
                    type="date"
                    name="fechaNacimiento"
                    value={formData.fechaNacimiento}
                    onChange={onChange}
                    required
                    className="form-control"
                    style={{ padding: '0.75rem', fontSize: '1rem', borderColor: '#5D4037' }}
                  />
                </div>

                <div className="col-md-6">
                  <label style={{ display: 'block', marginBottom: 8, fontWeight: 600, color: '#5D4037' }}>
                    Rol de Usuario *
                  </label>
                  <div 
                    className="form-check" 
                    style={{ 
                      padding: '0.75rem', 
                      backgroundColor: '#FFE0B2', 
                      borderRadius: 8,
                      border: '2px solid #5D4037'
                    }}
                  >
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="adminCheckbox"
                      checked={formData.tipoUsuario === 'Admin'}
                      onChange={handleCheckboxChange}
                      style={{ 
                        width: '1.5rem', 
                        height: '1.5rem',
                        cursor: 'pointer',
                        accentColor: '#e63946'
                      }}
                    />
                    <label 
                      className="form-check-label" 
                      htmlFor="adminCheckbox"
                      style={{ 
                        marginLeft: '0.5rem',
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        color: '#5D4037',
                        cursor: 'pointer'
                      }}
                    >
                      ¿Es Administrador?
                    </label>
                  </div>
                  <small style={{ color: '#666', marginTop: 4, display: 'block' }}>
                    {formData.tipoUsuario === 'Admin' ? 'Tendrá acceso al panel de administración' : 'Usuario cliente estándar'}
                  </small>
                </div>

                <div className="col-12 pt-4">
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <button
                      onClick={handleSubmit}
                      disabled={loading}
                      className="btn-admin"
                      style={{ 
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                        minWidth: '200px'
                      }}
                    >
                      <IoSaveOutline size={24} />
                      {loading ? 'Guardando...' : esEdicion ? 'Guardar Cambios' : 'Crear Usuario'}
                    </button>

                    {esEdicion && onEliminar && (
                      <button
                        type="button"
                        onClick={onEliminar}
                        className="btn-admin"
                        style={{ 
                          backgroundColor: '#e63946',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8
                        }}
                      >
                        <IoTrashOutline size={24} />
                        Eliminar
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={onCancelar}
                      className="btn-admin btn-small"
                      style={{ 
                        backgroundColor: '#6c757d',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8
                      }}
                    >
                      <IoCloseOutline size={24} />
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

export default FormUsuario;