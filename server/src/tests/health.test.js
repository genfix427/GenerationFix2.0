import mongoose from 'mongoose';
import { afterEach,describe,expect,it } from 'vitest';
import request from 'supertest';
import app from '../app.js';

const originalReadyState=mongoose.connection.readyState;
afterEach(()=>{mongoose.connection.readyState=originalReadyState;});

describe('GET /api/v1/health',()=>{
  it('returns a production-safe readiness response when MongoDB is connected',async()=>{
    mongoose.connection.readyState=1;
    const response=await request(app).get('/api/v1/health').expect(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe('healthy');
    expect(response.body.data.database).toBe('ready');
    expect(response.body.data).not.toHaveProperty('databaseUri');
  });

  it('fails readiness checks while MongoDB is disconnected',async()=>{
    mongoose.connection.readyState=0;
    const response=await request(app).get('/api/v1/health').expect(503);
    expect(response.body.data.status).toBe('unavailable');
    expect(response.body.data.database).toBe('disconnected');
  });
});
