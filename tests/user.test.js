const request = require('supertest');
const { app, db } = require('../server');

beforeAll(async () => {
  // This creates the table automatically for the test
  await db.schema.createTableIfNotExists('users', (table) => {
    table.increments('id');
    table.string('name');
    table.string('email');
  });
});

afterAll(async () => {
  await db('users').truncate(); // Requirement: Clean up data
  await db.destroy();           // Close connection
});

test('POST /users should create a user in the DB', async () => {
  const res = await request(app)
    .post('/users')
    .send({ name: 'Mustafa', email: 'mustafa@example.com' });

  expect(res.statusCode).toEqual(201);
  expect(res.body.name).toBe('Mustafa');

  // Verify it exists in the database (Requirement: Verify storage)
  const userInDb = await db('users').where({ email: 'mustafa@example.com' }).first();
  expect(userInDb).toBeDefined();
});