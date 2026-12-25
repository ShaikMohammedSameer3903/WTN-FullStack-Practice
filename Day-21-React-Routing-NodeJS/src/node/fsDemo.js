import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

async function runFsDemo() {
  console.log('--- Node.js fs (File System) Demo ---');
  const tempFile = path.join(os.tmpdir(), 'wtn-day21-student-record.txt');

  await fs.writeFile(tempFile, '101,Aarav Sharma,CSE,92\n', 'utf8');
  await fs.appendFile(tempFile, '102,Priya Nair,ECE,88\n', 'utf8');

  const content = await fs.readFile(tempFile, 'utf8');
  const stats = await fs.stat(tempFile);
  console.log('File size (bytes):', stats.size);
  console.log('File contents:\n' + content.trim());

  await fs.unlink(tempFile);
  console.log('Cleaned up temp file:', tempFile);
}

runFsDemo();
