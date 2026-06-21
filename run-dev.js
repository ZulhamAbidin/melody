const { spawn } = require('child_process');

console.log('\n=== Melody PPK: Memulai Layanan Ujian ===');
console.log('1. Menjalankan Next.js Frontend di http://localhost:3000');
console.log('2. Menjalankan NestJS Backend di http://localhost:4000\n');

// Spawn NestJS Backend (Port 4000)
const backend = spawn('npm', ['run', 'dev:backend'], { stdio: 'inherit', shell: true });

// Spawn Next.js Frontend (Port 3000)
const frontend = spawn('npm', ['run', 'dev:frontend'], { stdio: 'inherit', shell: true });

// Bersihkan process saat tombol Ctrl+C ditekan
const cleanup = () => {
  console.log('\nMematikan semua server Melody. Sampai jumpa!');
  backend.kill('SIGINT');
  frontend.kill('SIGINT');
  process.exit(0);
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
