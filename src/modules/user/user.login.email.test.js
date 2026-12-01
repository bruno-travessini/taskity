import { beforeEach, describe, expect, it } from 'vitest';
import { registerUser, loginUser, clearUsers } from './user.service.js';

describe('Login com e-mail em formato diferente do cadastro', () => {
  beforeEach(clearUsers);

  it('aceita e-mail com maiúsculas e espaços nas pontas', async () => {
    await registerUser('Ana', 'ana@email.com', 'senha123');
    await expect(loginUser('  ANA@Email.com ', 'senha123')).resolves.toMatchObject({ email: 'ana@email.com' });
  });

  it('continua recusando senha incorreta', async () => {
    await registerUser('Ana', 'ana@email.com', 'senha123');
    await expect(loginUser('ANA@email.com', 'errada')).rejects.toThrow('Credenciais inválidas');
  });
});
