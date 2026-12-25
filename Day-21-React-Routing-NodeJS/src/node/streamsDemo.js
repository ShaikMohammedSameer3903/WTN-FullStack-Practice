import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';

async function runStreamsDemo() {
  console.log('--- Node.js Streams Demo ---');
  const sourcePath = path.join(os.tmpdir(), 'wtn-day21-stream-in.txt');
  const destPath = path.join(os.tmpdir(), 'wtn-day21-stream-out.txt');

  await fs.promises.writeFile(sourcePath, 'aarav sharma\npriya nair\nrohan verma\n', 'utf8');

  const toUpperTransform = new Transform({
    transform(chunk, _encoding, callback) {
      callback(null, chunk.toString('utf8').toUpperCase());
    },
  });

  await pipeline(
    fs.createReadStream(sourcePath, { encoding: 'utf8', highWaterMark: 16 }),
    toUpperTransform,
    fs.createWriteStream(destPath, { encoding: 'utf8' })
  );

  const output = await fs.promises.readFile(destPath, 'utf8');
  console.log('Transformed stream output:\n' + output.trim());

  await Promise.all([fs.promises.unlink(sourcePath), fs.promises.unlink(destPath)]);
}

runStreamsDemo();
