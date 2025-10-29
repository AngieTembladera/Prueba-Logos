import React, { useState } from "react";
import { updateContact } from "../services/contactService";

function ContactList({ contacts, onDeleteContact, onUpdateContact }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    foto: "",
  });

  const startEditing = (contact) => {
    setEditingId(contact._id);
    setEditForm({
      nombre: contact.nombre,
      telefono: contact.telefono,
      correo: contact.correo,
      foto: contact.foto || "",
    });
  };

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setEditForm({ ...editForm, foto: reader.result });
    reader.readAsDataURL(file);
  };

  const handleSave = async (id) => {
    try {
      const updated = await updateContact(id, editForm);
      onUpdateContact(updated);
      setEditingId(null);
    } catch (err) {
      console.error("Error al editar:", err);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  if (!contacts || contacts.length === 0) return <p>No hay contactos aún.</p>;

  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <div key={contact._id} className="contact-card">
          {editingId === contact._id ? (
            <>
              {editForm.foto && (
                <img
                  src={editForm.foto}
                  alt="preview"
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginBottom: 10,
                  }}
                />
              )}
              <input
                name="nombre"
                value={editForm.nombre}
                onChange={handleChange}
                placeholder="Nombre"
              />
              <input
                name="telefono"
                value={editForm.telefono}
                onChange={handleChange}
                placeholder="Teléfono"
              />
              <input
                name="correo"
                value={editForm.correo}
                onChange={handleChange}
                placeholder="Correo"
              />
              <input type="file" accept="image/*" onChange={handleFileChange} />
              <button onClick={() => handleSave(contact._id)}>💾 Guardar</button>
              <button onClick={cancelEdit}>❌ Cancelar</button>
            </>
          ) : (
            <>
              {contact.foto ? (
                <img
                  src={contact.foto}
                  alt={contact.nombre}
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginBottom: 10,
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: "50%",
                    background: "#e0e0e0",
                    marginBottom: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  Sin foto
                </div>
              )}
              <p><strong>Nombre:</strong> {contact.nombre}</p>
              <p><strong>Teléfono:</strong> {contact.telefono}</p>
              <p><strong>Email:</strong> {contact.correo}</p>
              <button onClick={() => startEditing(contact)}>✏️ Editar</button>
              <button onClick={() => onDeleteContact(contact._id)}>🗑️ Eliminar</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ContactList;
