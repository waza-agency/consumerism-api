const request = require('supertest');
const app = require('../app');

describe('Express App', () => {
  test('GET / should return 200', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
  });

  test('GET /users should return 200', async () => {
    const response = await request(app).get('/users');
    expect(response.status).toBe(200);
  });

  test('GET /nonexistent should return 404', async () => {
    const response = await request(app).get('/nonexistent');
    expect(response.status).toBe(404);
  });
});