import { beforeEach, describe, expect, it } from 'vitest';
import { registerUser, clearUsers } from './user.service.js';

describe('Validação de nome', () => {
  beforeEach(clearUsers);
  it('recusa nome composto apenas por espaços', async () => {
    await expect(registerUser('   ', 'ana@example.com', 'senha123')).rejects.toThrow('Nome inválido');
  });
  it('aceita nome válido', async () => {
    await expect(registerUser('Ana', 'ana@example.com', 'senha123')).resolves.toMatchObject({ name: 'Ana' });
  });
});
