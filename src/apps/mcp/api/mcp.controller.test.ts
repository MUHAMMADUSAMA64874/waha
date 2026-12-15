import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request = require('supertest');
import { McpService } from '../mcp.service';
import { McpController } from './mcp.controller';

describe('stateless MCP endpoint', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [McpController],
      providers: [McpService],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('declines standalone SSE streams and advertises POST', async () => {
    await request(app.getHttpServer())
      .get('/mcp')
      .set('Accept', 'text/event-stream')
      .expect(405)
      .expect('Allow', 'POST');
  });

  it('declines session termination on the stateless transport', async () => {
    await request(app.getHttpServer())
      .delete('/mcp')
      .expect(405)
      .expect('Allow', 'POST');
  });

  it('still accepts POST notifications', async () => {
    await request(app.getHttpServer())
      .post('/mcp')
      .set('Accept', 'application/json, text/event-stream')
      .send({ jsonrpc: '2.0', method: 'notifications/initialized' })
      .expect(202);
  });
});
