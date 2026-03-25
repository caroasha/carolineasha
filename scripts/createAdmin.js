require('dotenv').config();
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('⚠️  Current authentication uses environment variables.');
console.log('To create/update admin, please edit your .env file:\n');

rl.question('Enter admin email: ', (email) => {
  rl.question('Enter admin password: ', (password) => {
    console.log(`\nAdd these lines to your .env file:`);
    console.log(`ADMIN_EMAIL=${email}`);
    console.log(`ADMIN_PASSWORD=${password}`);
    console.log('\nThen restart your server.');
    rl.close();
  });
});