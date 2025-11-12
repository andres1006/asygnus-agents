const mongoose = require('mongoose');

// URI de conexión basada en el docker-compose
const MONGO_URI = 'mongodb://mongodb:27017/LibreChat';

async function listUsers() {
  try {
    console.log('Conectando a MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('Conectado exitosamente\n');

    // Obtener el modelo User
    const { createModels } = require('@librechat/data-schemas');
    const { User } = createModels(mongoose);

    // Buscar todos los usuarios
    const users = await User.find({}, 'email provider avatar username name createdAt role').lean();

    if (users.length === 0) {
      console.log('No se encontraron usuarios en la base de datos.');
    } else {
      console.log('Lista de Usuarios:');
      console.log('='.repeat(80));
      
      users.forEach((user, index) => {
        console.log(`\nUsuario #${index + 1}:`);
        console.log(`  ID: ${user._id}`);
        console.log(`  Email: ${user.email || 'N/A'}`);
        console.log(`  Username: ${user.username || 'N/A'}`);
        console.log(`  Nombre: ${user.name || 'N/A'}`);
        console.log(`  Proveedor: ${user.provider || 'local'}`);
        console.log(`  Rol: ${user.role || 'USER'}`);
        console.log(`  Creado: ${user.createdAt || 'N/A'}`);
        console.log('-'.repeat(80));
      });

      console.log(`\nTotal de usuarios: ${users.length}`);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error al listar usuarios:', err.message);
    process.exit(1);
  }
}

listUsers();

