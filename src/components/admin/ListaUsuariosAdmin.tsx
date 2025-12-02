
import React from 'react';
import { IoAddCircle, IoCreateOutline, IoTrashOutline, IoAlertCircle } from 'react-icons/io5';
import type { User } from '../../interfaces/User';
import "/src/assets/styles/Admin.css";

interface ListaUsuariosAdminProps {
  usuarios: User[];
  loading: boolean;
  error: string;
  mensaje: string;
  onNuevoUsuario: () => void;
  onEditarUsuario: (usuario: User) => void;
  onEliminarUsuario: (id: number) => void;
}

const ListaUsuariosAdmin: React.FC<ListaUsuariosAdminProps> = ({
  usuarios,
  loading,
  error,
  mensaje,
  onNuevoUsuario,
  onEditarUsuario,
  onEliminarUsuario
}) => {
  
  const handleEliminar = (id: number, nombre: string) => {
    if (window.confirm(`¿Estás seguro de eliminar al usuario "${nombre}"?`)) {
      onEliminarUsuario(id);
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
      <h2 className="admin-title">Gestión de Usuarios</h2>

      <div className="admin-card" style={{ padding: '16px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div />
          <button
            onClick={onNuevoUsuario}
            className="btn-admin"
            style={{ display: 'flex', gap: 8, alignItems: 'center' }}
          >
            <IoAddCircle size={20} />
            Nuevo Usuario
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
            <p style={{ color: '#5D4037', marginTop: 10 }}>Cargando usuarios...</p>
          </div>
        ) : usuarios.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 30, color: '#5D4037' }}>
            <p style={{ fontSize: 18, fontWeight: 700 }}>No hay usuarios registrados</p>
            <p style={{ marginTop: 6 }}>Haz clic en "Nuevo Usuario" para agregar uno</p>
          </div>
        ) : (
          
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              alignItems: 'center',
              width: '100%'
            }}
          >
            
            {usuarios.map((usuario) => (
              <div
                key={usuario.id}
                className="admin-card"
                style={{
                  display: 'flex',
                  gap: 16,
                  alignItems: 'center',
                  padding: '14px 16px',
                  width: '90%',
                  maxWidth: '1000px',
                  minHeight: 'auto',
                  margin: '0 auto'
                }}
              >
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 8,
                    backgroundColor: '#5D4037',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: 28,
                    fontWeight: 'bold',
                    flexShrink: 0
                  }}
                >
                  {usuario.nombre.charAt(0)}{usuario.apellido.charAt(0)}
                </div>

                <div style={{ flex: 1 }}>
    
                  <div className="admin-h5" style={{ marginBottom: '6px' }}>
                    {usuario.nombre} {usuario.apellido}
                  </div>
                  
                  <div style={{ fontSize: '0.9rem', color: '#5D4037', lineHeight: '1.4' }}>
                    <div style={{ marginBottom: '3px' }}>
                      <strong>Email:</strong> {usuario.correo}
                    </div>
                    
                    {usuario.rut && (
                      <span style={{ marginRight: '12px' }}>
                        <strong>RUT:</strong> {usuario.rut}
                      </span>
                    )}
                    
                    {usuario.telefono && (
                      <span>
                        <strong>Tel:</strong> {usuario.telefono}
                      </span>
                    )}
                  </div>

                  <div style={{ marginTop: 8, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span 
                      className="admin-badge"
                      style={{
                        backgroundColor: usuario.tipoUsuario === 'Admin' ? '#e63946' : '#D4A373',
                        color: 'white',
                        fontSize: '0.85rem',
                        padding: '4px 10px'
                      }}
                    >
                      {usuario.tipoUsuario === 'Admin' ? '👑 Admin' : '👤 Cliente'}
                    </span>
                    <span 
                      className="admin-badge" 
                      style={{ 
                        backgroundColor: '#8B6F47', 
                        color: 'white',
                        fontSize: '0.85rem',
                        padding: '4px 10px'
                      }}
                    >
                      📅 {usuario.fechaNacimiento}
                    </span>
                  </div>
                </div>

                <div className="admin-actions" style={{ alignSelf: 'center', display: 'flex', gap: 8 }}>
                  <button
                    onClick={() => onEditarUsuario(usuario)}
                    className="btn-admin btn-small"
                    style={{ backgroundColor: '#5D4037', color: 'white', padding: '8px 12px' }}
                    title="Editar"
                  >
                    <IoCreateOutline size={18} />
                  </button>

                  <button
                    onClick={() => handleEliminar(usuario.id!, `${usuario.nombre} ${usuario.apellido}`)}
                    className="btn-admin btn-small"
                    style={{ backgroundColor: '#e63946', color: 'white', padding: '8px 12px' }}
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

export default ListaUsuariosAdmin;