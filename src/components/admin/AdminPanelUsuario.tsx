
import React, { useState, useEffect } from 'react';
import type { ChangeEvent } from 'react';
import type { User, UserFormData, VistaUsuario } from '../../interfaces/User';
import { UserApi } from '../../services/userApi';
import ListaUsuariosAdmin from './ListaUsuariosAdmin';
import FormUsuario from './FormUsuario';

const AdminPanelUsuarios: React.FC = () => {
  const [usuarios, setUsuarios] = useState<User[]>([]);
  const [vista, setVista] = useState<VistaUsuario>('lista');
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [mensaje, setMensaje] = useState<string>('');

  const [formData, setFormData] = useState<UserFormData>({
    nombre: '',
    apellido: '',
    correo: '',
    password: '',
    fechaNacimiento: '',
    tipoUsuario: '',
    rut: '',
    telefono: '',
    direccion: ''
  });

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await UserApi.obtenerTodos();
      setUsuarios(data);
    } catch (err) {
      setError('No se pudieron cargar los usuarios. Verifica que el backend esté corriendo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev: UserFormData) => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellido: '',
      correo: '',
      password: '',
      fechaNacimiento: '',
      tipoUsuario: '',
      rut: '',
      telefono: '',
      direccion: ''
    });
  };

  const handleNuevoUsuario = () => {
    resetForm();
    setError('');
    setMensaje('');
    setVista('crear');
  };

  const handleEditarUsuario = (usuario: User) => {
    setUsuarioSeleccionado(usuario);
    setFormData({
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      correo: usuario.correo,
      password: '', // No prellenar la contraseña
      fechaNacimiento: usuario.fechaNacimiento,
      tipoUsuario: usuario.tipoUsuario,
      rut: usuario.rut || '',
      telefono: usuario.telefono || '',
      direccion: usuario.direccion || ''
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
      const usuarioData = {
        nombre: formData.nombre,
        apellido: formData.apellido,
        correo: formData.correo,
        password: formData.password,
        fechaNacimiento: formData.fechaNacimiento,
        tipoUsuario: formData.tipoUsuario,
        rut: formData.rut,
        telefono: formData.telefono,
        direccion: formData.direccion
      };

      if (vista === 'editar' && usuarioSeleccionado) {
        await UserApi.actualizar(usuarioSeleccionado.id!, usuarioData);
        setMensaje('Usuario actualizado exitosamente');
      } else {
        await UserApi.crear(usuarioData);
        setMensaje('Usuario creado exitosamente');
      }

      await cargarUsuarios();
      setTimeout(() => {
        setVista('lista');
        setMensaje('');
        setUsuarioSeleccionado(null);
        resetForm();
      }, 1500);
    } catch (err) {
      setError(vista === 'editar' ? 'Error al actualizar el usuario' : 'Error al crear el usuario');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async (id: number) => {
    setLoading(true);
    setError('');

    try {
      await UserApi.eliminar(id);
      setMensaje('Usuario eliminado exitosamente');
      await cargarUsuarios();
      setVista('lista');
      setUsuarioSeleccionado(null);
      setTimeout(() => setMensaje(''), 3000);
    } catch (err) {
      setError('Error al eliminar el usuario');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = () => {
    setVista('lista');
    setUsuarioSeleccionado(null);
    resetForm();
    setError('');
    setMensaje('');
  };

  const handleEliminarDesdeForm = () => {
    if (usuarioSeleccionado && usuarioSeleccionado.id) {
      if (window.confirm(`¿Estás seguro de eliminar a "${usuarioSeleccionado.nombre} ${usuarioSeleccionado.apellido}"?`)) {
        handleEliminar(usuarioSeleccionado.id);
      }
    }
  };

  if (vista === 'lista') {
    return (
      <ListaUsuariosAdmin
        usuarios={usuarios}
        loading={loading}
        error={error}
        mensaje={mensaje}
        onNuevoUsuario={handleNuevoUsuario}
        onEditarUsuario={handleEditarUsuario}
        onEliminarUsuario={handleEliminar}
      />
    );
  }

  return (
    <FormUsuario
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

export default AdminPanelUsuarios;