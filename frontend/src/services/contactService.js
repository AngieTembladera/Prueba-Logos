import axios from 'axios';

const API_BASE = 'http://localhost:5000/api'; 

export const getContacts = async () => {
  const res = await axios.get(`${API_BASE}/contactos`);
  return res.data;
};

export const createContact = async (contact) => {

  const res = await axios.post(`${API_BASE}/contactos`, contact, {
    headers: { 'Content-Type': 'application/json' }
  });
  return res.data;
};

export const updateContact = async (id, contact) => {
  const res = await axios.put(`${API_BASE}/contactos/${id}`, contact);
  return res.data;
};


export const deleteContact = async (id) => {
  await axios.delete(`${API_BASE}/contactos/${id}`);
};
