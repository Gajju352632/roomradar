const bcrypt = require('bcryptjs');

async function check() {
  try {
    console.log('Testing await genSalt...');
    const salt = await bcrypt.genSalt(10);
    console.log('salt:', salt);
    const hash = await bcrypt.hash('test', salt);
    console.log('hash:', hash);
  } catch (e) {
    console.log('Error in await:', e.message);
  }
}

check();
