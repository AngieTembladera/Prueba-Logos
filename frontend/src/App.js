import React, { useEffect, useState } from "react";
import "./App.css";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import {
  getContacts,
  deleteContact,
} from "./services/contactService";

function App() {
  const [contacts, setContacts] = useState([]);

  const loadContacts = async () => {
    try {
      const data = await getContacts();
      setContacts(data);
    } catch (err) {
      console.error("Error loadContacts", err);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const handleAddContact = (newContact) => {
    setContacts((prev) => [newContact, ...prev]);
  };

  const handleDelete = async (id) => {
    try {
      await deleteContact(id);
      setContacts((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.error("Error delete", err);
    }
  };

  const handleUpdate = (updatedContact) => {
    setContacts((prev) =>
      prev.map((c) => (c._id === updatedContact._id ? updatedContact : c))
    );
  };

  return (
    <div className="app-wrap">
      <div className="container">
        <h1>📒 Lista de Contactos</h1>
        <ContactForm onAddContact={handleAddContact} />
        <hr />
        <ContactList
          contacts={contacts}
          onDeleteContact={handleDelete}
          onUpdateContact={handleUpdate}
        />
      </div>
    </div>
  );
}

export default App;
