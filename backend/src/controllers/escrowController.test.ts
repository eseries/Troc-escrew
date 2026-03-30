import request from 'supertest';
import { app } from '../server';
import { sequelize } from '../config/database';

describe('Escrow Controller Integrated', () => {
  let buyerToken: string;
  let sellerToken: string;
  let sellerPhone: string;
  let escrowId: number;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    
    // Register Seller
    const resSeller = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'seller@example.com',
        password: 'password123',
        phone: '1112223333',
        fullName: 'Seller User'
      });
    sellerToken = resSeller.body.token;
    sellerPhone = '1112223333';

    // Register Buyer
    const resBuyer = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'buyer@example.com',
        password: 'password123',
        phone: '4445556666',
        fullName: 'Buyer User'
      });
    buyerToken = resBuyer.body.token;

    // Deposit to Buyer wallet
    await request(app)
      .post('/api/wallet/deposit')
      .set('Authorization', `Bearer ${buyerToken}`)
      .send({ amount: 5000 });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('should create an escrow', async () => {
    const res = await request(app)
      .post('/api/escrow/create')
      .set('Authorization', `Bearer ${buyerToken}`)
      .send({
        title: 'MacBook Pro',
        amount: 2000,
        sellerPhone: sellerPhone,
        deliveryMethod: 'pickup',
        inspectionPeriod: 3
      });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe('pending');
    escrowId = res.body.id;
  });

  it('should fund an escrow', async () => {
    const res = await request(app)
      .patch(`/api/escrow/${escrowId}/fund`)
      .set('Authorization', `Bearer ${buyerToken}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('funded');

    // Check buyer balance (5000 - 2000 = 3000)
    const resWallet = await request(app)
      .get('/api/wallet/info')
      .set('Authorization', `Bearer ${buyerToken}`);
    expect(Number(resWallet.body.balance)).toBe(3000);
  });

  it('should update status to shipped', async () => {
    const res = await request(app)
      .patch(`/api/escrow/${escrowId}/status`)
      .set('Authorization', `Bearer ${sellerToken}`)
      .send({ status: 'shipped' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('shipped');
  });

  it('should update status to delivered', async () => {
    const res = await request(app)
      .patch(`/api/escrow/${escrowId}/status`)
      .set('Authorization', `Bearer ${sellerToken}`)
      .send({ status: 'delivered' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('delivered');
  });

  it('should release an escrow', async () => {
    const res = await request(app)
      .patch(`/api/escrow/${escrowId}/release`)
      .set('Authorization', `Bearer ${buyerToken}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('released');

    // Check seller balance (should be 2000)
    const resWallet = await request(app)
      .get('/api/wallet/info')
      .set('Authorization', `Bearer ${sellerToken}`);
    expect(Number(resWallet.body.balance)).toBe(2000);
  });
});
