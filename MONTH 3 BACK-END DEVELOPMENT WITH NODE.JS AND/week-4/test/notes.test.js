const request = require('supertest');
const { expect } = require('chai');
const { app } = require('../src/index');
const store = require('../src/store');

describe('Notes API', () => {
  beforeEach(() => {
    store.resetStore();
  });

  it('GET /health should return ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal({ status: 'ok' });
  });

  it('POST /api/notes should validate payload', async () => {
    const bad = await request(app).post('/api/notes').send({ title: '' });
    expect(bad.status).to.equal(400);
    expect(bad.body.error).to.match(/title must be a non-empty string/);
  });

  it('CRUD flow works', async () => {
    // Create
    const createRes = await request(app)
      .post('/api/notes')
      .send({ title: 'First', content: 'Hello' });
    expect(createRes.status).to.equal(201);
    expect(createRes.body).to.include.keys('id', 'title', 'content', 'createdAt', 'updatedAt');

    const id = createRes.body.id;

    // List
    const listRes = await request(app).get('/api/notes');
    expect(listRes.status).to.equal(200);
    expect(listRes.body).to.be.an('array').with.lengthOf(1);

    // Get
    const getRes = await request(app).get(`/api/notes/${id}`);
    expect(getRes.status).to.equal(200);
    expect(getRes.body.id).to.equal(id);

    // Update
    const updateRes = await request(app)
      .put(`/api/notes/${id}`)
      .send({ title: 'Updated', content: 'Updated content' });
    expect(updateRes.status).to.equal(200);
    expect(updateRes.body.title).to.equal('Updated');
    expect(updateRes.body.content).to.equal('Updated content');
    expect(new Date(updateRes.body.updatedAt).getTime()).to.be.greaterThan(new Date(updateRes.body.createdAt).getTime());

    // Delete
    const delRes = await request(app).delete(`/api/notes/${id}`);
    expect(delRes.status).to.equal(204);

    // Get after delete -> 404
    const notFound = await request(app).get(`/api/notes/${id}`);
    expect(notFound.status).to.equal(404);
  });

  it('PUT /api/notes/:id validates updates and 404s unknown id', async () => {
    const missing = await request(app).put('/api/notes/does-not-exist').send({ title: 'x' });
    expect(missing.status).to.equal(404);

    const { body: created } = await request(app).post('/api/notes').send({ title: 'T' });
    const bad = await request(app).put(`/api/notes/${created.id}`).send({ title: '' });
    expect(bad.status).to.equal(400);
  });
});


