import { DataSource } from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity';
import * as bcrypt from 'bcrypt';
import 'dotenv/config';
import { AppDataSource } from '../../data-source'; 

async function runSeed() {
  const ds: DataSource = await AppDataSource.initialize();
  const repo = ds.getRepository(Usuario);

  const adminExist = await repo.findOne({ where: { email: 'admin@kyba.com' } });
  if (!adminExist) {
    const admin = repo.create({
      nombre: 'Administrador General',
      email: 'admin@kyba.com',
      password: await bcrypt.hash('kybadmin2025!', 10),
      rol: 'admin',
    });
    await repo.save(admin);
    console.log('Usuario admin creado');
  }

  const encargadoExist = await repo.findOne({ where: { email: 'encargado@kyba.com' } });
  if (!encargadoExist) {
    const encargado = repo.create({
      nombre: 'Encargado de Ventas',
      email: 'encargado@kyba.com',
      password: await bcrypt.hash('encargado123', 10),
      rol: 'encargado',
    });
    await repo.save(encargado);
    console.log('✅ Usuario encargado creado');
  }

  await ds.destroy();
  console.log('Seed completado');
}

runSeed().catch(console.error);
