require('dotenv').config();

function checkAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (adminEmail && adminPassword) {
    console.log('✅ Admin credentials found in environment:');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${'*'.repeat(adminPassword.length)}`);
  } else {
    console.log('❌ Admin credentials NOT found in .env file');
    console.log('   Please set ADMIN_EMAIL and ADMIN_PASSWORD in your .env');
  }
  process.exit(0);
}

checkAdmin();