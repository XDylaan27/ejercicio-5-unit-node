const express = require('express');
const app = express();

app.use(express.json());

let contacts = [];
let nextId = 1;

const resetContacts = () => {
  contacts = [];
  nextId = 1;
};

app.get('/api/contacts', (req, res) => {
  res.status(200).json(contacts);
});

app.get('/api/contacts/:id', (req, res) => {
  const id = Number(req.params.id);
  const contact = contacts.find(c => c.id === id);
  
  if (!contact) {
    return res.status(404).json({ message: 'Contacto no encontrado' });
  }
  res.status(200).json(contact);
});

app.post('/api/contacts', (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Faltan campos obligatorios' });
  }
  if (!email.includes('@')) {
    return res.status(400).json({ message: 'El email debe ser válido' });
  }

  const newContact = {
    id: nextId++,
    name,
    email,
    phone: phone || null 
  };
  
  contacts.push(newContact);
  res.status(201).json(newContact);
});

app.put('/api/contacts/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = contacts.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Contacto no encontrado' });
  }

  contacts[index] = { ...contacts[index], ...req.body };
  
  res.status(200).json(contacts[index]);
});

app.delete('/api/contacts/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = contacts.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Contacto no encontrado' });
  }

  contacts.splice(index, 1);
  res.status(200).json({ message: 'Contacto eliminado.' });
});

module.exports = { app, resetContacts };