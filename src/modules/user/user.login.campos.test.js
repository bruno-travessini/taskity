import { beforeEach, describe, expect, it } from 'vitest';
import { registerUser, loginUser, clearUsers } from './user.service.js';

describe('Login com campos obrigatórios', () => {
  beforeEach(clearUsers);

  it('recusa login sem e-mail', async () => {
    await expect(loginUser('', 'senha123')).rejects.toThrow('Campos obrigatórios');
  });

  it('recusa login sem senha', async () => {
    await registerUser('Ana', 'ana@email.com', 'senha123');
    await expect(loginUser('ana@email.com', '')).rejects.toThrow('Campos obrigatórios');
  });
});
