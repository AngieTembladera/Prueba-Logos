// frontend/src/components/ContactForm.js
import React, { useState } from 'react';
import { createContact } from '../services/contactService';

function ContactForm({ onAddContact }) {
  const [form, setForm] = useState({ nombre: '', telefono: '', correo: '', foto: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm(prev => ({ ...prev, foto: reader.result })); 
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newContact = await createContact(form);
      setMessage('✅ Contacto agregado');
      setForm({ nombre: '', telefono: '', correo: '', foto: '' });
      onAddContact(newContact); // actualizar lista en App
      setTimeout(() => setMessage(''), 2500);
    } catch (err) {
      console.error('Error crear contacto:', err);
      setMessage('❌ Error al crear contacto');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
      <input name="telefono" placeholder="Teléfono" value={form.telefono} onChange={handleChange} required />
      <input name="correo" placeholder="Correo" value={form.correo} onChange={handleChange} required />
      <input type="file" accept="image/*" onChange={handleFileChange} />
      {form.foto && <img src={form.foto} alt="preview" style={{ width: 90, height: 90, borderRadius: '50%', objectFit: 'cover', marginTop: 8 }} />}
      <button type="submit">Agregar</button>
      {message && <p>{message}</p>}
    </form>
  );
}

export default ContactForm;
