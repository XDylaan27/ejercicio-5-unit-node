const request = require('supertest');
const { app, resetContacts } = require('../src/app');

describe('API REST de Contactos', () => {

  beforeEach(() => {
    resetContacts();
  });

  it('GET /api/contacts devuelve status 200 y un array', async () => {
    const res = await request(app).get('/api/contacts');
    
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(0); 
  }); 

  it('POST /api/contacts crea el contacto y devuelve 201 con el objeto creado', async () => {
    const newContact = { name: 'Juan', email: 'juan@correo.com', phone: '123456' };
    const res = await request(app).post('/api/contacts').send(newContact);
    
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id', 1);
    expect(res.body.name).toBe('Juan');
  });

  it('POST /api/contacts devuelve 400 si falta el name', async () => {
    const res = await request(app).post('/api/contacts').send({ email: 'juan@correo.com' });
    expect(res.statusCode).toBe(400);
  });

  it('POST /api/contacts devuelve 400 si el email no tiene @', async () => {
    const res = await request(app).post('/api/contacts').send({ name: 'Juan', email: 'juancorreo.com' });
    expect(res.statusCode).toBe(400);
  });

  it('GET /api/contacts/:id devuelve el contacto correcto', async () => {
    const created = await request(app).post('/api/contacts').send({ name: 'Ana', email: 'ana@correo.com' });
    const id = created.body.id;

    const res = await request(app).get(`/api/contacts/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Ana');
  });

  it('GET /api/contacts/:id devuelve 404 para un ID inexistente', async () => {
    const res = await request(app).get('/api/contacts/999');
    expect(res.statusCode).toBe(404);
  });

  it('PUT /api/contacts/:id actualiza correctamente los campos enviados', async () => {
    const created = await request(app).post('/api/contacts').send({ name: 'Carlos', email: 'carlos@correo.com' });
    const id = created.body.id;

    const res = await request(app).put(`/api/contacts/${id}`).send({ name: 'Carlos Editado' });
    
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Carlos Editado');
    expect(res.body.email).toBe('carlos@correo.com');
  });

  it('DELETE /api/contacts/:id elimina el contacto y devuelve confirmación', async () => {
    const created = await request(app).post('/api/contacts').send({ name: 'María', email: 'maria@correo.com' });
    const id = created.body.id;

    const res = await request(app).delete(`/api/contacts/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Contacto eliminado.');

    const checkRes = await request(app).get(`/api/contacts/${id}`);
    expect(checkRes.statusCode).toBe(404);
  });

  it('DELETE /api/contacts/:id devuelve 404 para ID inexistente', async () => {
    const res = await request(app).delete('/api/contacts/999');
    expect(res.statusCode).toBe(404);
  });

}); 