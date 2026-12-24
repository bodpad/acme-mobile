import { getOrders, getOrder } from '../client';

beforeEach(() => {
  global.fetch = jest.fn();
});

function respond(status, body) {
  global.fetch.mockResolvedValue({ ok: status < 400, status, json: async () => body });
}

describe('getOrders', () => {
  test('requests page 1 by default', async () => {
    respond(200, []);
    await getOrders();
    expect(global.fetch).toHaveBeenCalledWith('https://api.acme.example/orders?page=1');
  });

  test('requests the given page', async () => {
    respond(200, []);
    await getOrders(3);
    expect(global.fetch).toHaveBeenCalledWith('https://api.acme.example/orders?page=3');
  });

  test('returns the parsed body', async () => {
    respond(200, [{ id: 1 }]);
    await expect(getOrders()).resolves.toEqual([{ id: 1 }]);
  });

  test('throws with the status on failure', async () => {
    respond(503, {});
    await expect(getOrders()).rejects.toThrow('Orders request failed: 503');
  });
});

describe('getOrder', () => {
  test('requests the order by id', async () => {
    respond(200, { id: 9 });
    await getOrder(9);
    expect(global.fetch).toHaveBeenCalledWith('https://api.acme.example/orders/9');
  });

  test('throws on 404', async () => {
    respond(404, {});
    await expect(getOrder(9)).rejects.toThrow('Order request failed: 404');
  });
});
