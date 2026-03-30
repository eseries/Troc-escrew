import request from 'supertest';
import { app } from '../server';
import { sequelize } from '../config/database';

describe('Wallet Controller', () => {
  let token: string;
  let userId: number;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    
    // Register a user to test with
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'wallet@example.com',
        password: 'password123',
        phone: '0987654321',
        fullName: 'Wallet User'
      });
    
    token = res.body.token;
    userId = res.body.id;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should get initial wallet info', async () => {
    const res = await request(app)
      .get('/api/wallet/info')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Number(res.body.balance)).toBe(0);
    expect(res.body.transactions).toHaveLength(0);
  });

  it('should deposit funds', async () => {
    const res = await request(app)
      .post('/api/wallet/deposit')
      .set('Authorization', `Bearer ${token}`)
      .send({
        amount: 1000,
        reference: 'test-ref'
      });

    expect(res.status).toBe(200);
    expect(Number(res.body.balance)).toBe(1000);
  });

  it('should withdraw funds', async () => {
    const res = await request(app)
      .post('/api/wallet/withdraw')
      .set('Authorization', `Bearer ${token}`)
      .send({
        amount: 400
      });

    expect(res.status).toBe(200);
    expect(Number(res.body.balance)).toBe(600);
  });

  it('should fail withdrawal if insufficient balance', async () => {
    const res = await request(app)
      .post('/api/wallet/withdraw')
      .set('Authorization', `Bearer ${token}`)
      .send({
        amount: 1000
      });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Insufficient balance');
  });

  it('should show transactions in history', async () => {
    const res = await request(app)
      .get('/api/wallet/info')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.transactions).toHaveLength(2); // Deposit and Withdrawal
    expect(res.body.transactions[0].type).toBe('withdrawal');
    expect(res.body.transactions[1].type).toBe('deposit');
  });
});
