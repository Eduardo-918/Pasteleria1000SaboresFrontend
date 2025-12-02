
import { useState } from 'react';
import { IoStorefrontOutline, IoPeopleOutline } from 'react-icons/io5';
import AdminPanel from '../components/admin/AdminPanel';
import AdminPanelUsuarios from '../components/admin/AdminPanelUsuario';
import "/src/assets/styles/Admin.css";

type TabType = 'productos' | 'usuarios';

function Admin() {
  const [tabActiva, setTabActiva] = useState<TabType>('productos');

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFF5E1' }}>
      
      <div 
        style={{ 
          backgroundColor: '#5D4037',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}
      >
        <div className="container" style={{ padding: '1.5rem 0' }}>
          <h1 
            style={{ 
              fontSize: '2rem',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '0.5rem'
            }}
          >
            Panel de Administración
          </h1>
          <p style={{ color: '#FFE0B2', marginBottom: 0, fontSize: '0.95rem' }}>
            Gestiona productos y usuarios de tu pastelería
          </p>
        </div>
        
        <div className="container">
          <div style={{ display: 'flex', borderBottom: 'none' }}>
            <button
              onClick={() => setTabActiva('productos')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                border: 'none',
                backgroundColor: tabActiva === 'productos' ? '#FFF5E1' : 'transparent',
                color: tabActiva === 'productos' ? '#5D4037' : '#FFE0B2',
                fontWeight: tabActiva === 'productos' ? 'bold' : 'normal',
                fontSize: '1rem',
                cursor: 'pointer',
                borderTopLeftRadius: '8px',
                borderTopRightRadius: '8px',
                transition: 'all 0.3s ease',
                borderBottom: tabActiva === 'productos' ? '3px solid #5D4037' : 'none'
              }}
              onMouseEnter={(e) => {
                if (tabActiva !== 'productos') {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 224, 178, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (tabActiva !== 'productos') {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <IoStorefrontOutline size={24} />
              <span>Productos</span>
            </button>
            
            <button
              onClick={() => setTabActiva('usuarios')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                border: 'none',
                backgroundColor: tabActiva === 'usuarios' ? '#FFF5E1' : 'transparent',
                color: tabActiva === 'usuarios' ? '#5D4037' : '#FFE0B2',
                fontWeight: tabActiva === 'usuarios' ? 'bold' : 'normal',
                fontSize: '1rem',
                cursor: 'pointer',
                borderTopLeftRadius: '8px',
                borderTopRightRadius: '8px',
                transition: 'all 0.3s ease',
                borderBottom: tabActiva === 'usuarios' ? '3px solid #5D4037' : 'none'
              }}
              onMouseEnter={(e) => {
                if (tabActiva !== 'usuarios') {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 224, 178, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (tabActiva !== 'usuarios') {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <IoPeopleOutline size={24} />
              <span>Usuarios</span>
            </button>
          </div>
        </div>
      </div>

      <div>
        {tabActiva === 'productos' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <AdminPanel />
          </div>
        )}
        
        {tabActiva === 'usuarios' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <AdminPanelUsuarios />
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default Admin;