const bcrypt = require('bcryptjs');
console.log('bcrypt keys:', Object.keys(bcrypt));
try {
  bcrypt.genSalt(10, (err, salt) => {
    if (err) throw err;
    console.log('genSalt callback OK');
    bcrypt.hash('test', salt, (err, hash) => {
      if (err) throw err;
      console.log('hash callback OK');
    });
  });
} catch (e) {
  console.log('error:', e.message);
}
