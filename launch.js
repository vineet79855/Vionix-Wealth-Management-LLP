#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Vionix Wealth Management React App (JavaScript)...');
console.log('📦 Built with: React 18 + Vite + Tailwind CSS + Framer Motion');
console.log('🌐 Opening at: http://localhost:3000');
console.log('⏹️  Press Ctrl+C to stop\n');

const dev = spawn('npm', ['run', 'dev'], {
  stdio: 'inherit',
  shell: true,
  cwd: __dirname
});

dev.on('close', (code) => {
  console.log(`\n✅ Development server stopped with code ${code}`);
});
