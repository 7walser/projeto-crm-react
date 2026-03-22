/**
 * Seed script — Cria os roles padrão e um usuário admin inicial.
 * Executar com: npm run prisma:seed
 */

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const ROLES = ['ADMIN', 'SALES', 'SUPPLIES', 'FINANCIAL', 'PRODUCTION'] as const;

async function main() {
  console.log('🌱 Seeding database...');

  // Cria os roles padrão do sistema
  for (const roleName of ROLES) {
    await prisma.role.upsert({
      where: { name: roleName },
      update: {},
      create: { name: roleName },
    });
    console.log(`  ✅ Role "${roleName}" criado/verificado`);
  }

  // Busca o role ADMIN para vincular ao usuário padrão
  const adminRole = await prisma.role.findUnique({ where: { name: 'ADMIN' } });

  if (!adminRole) {
    throw new Error('Role ADMIN não encontrado após seed');
  }

  // Cria usuário admin padrão
  const hashedPassword = await bcrypt.hash('admin123', 10);

  await prisma.user.upsert({
    where: { email: 'admin@automacao.com' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@automacao.com',
      password: hashedPassword,
      roleId: adminRole.id,
    },
  });

  console.log('  ✅ Usuário admin criado (admin@automacao.com / admin123)');
  console.log('🌱 Seed concluído!');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
