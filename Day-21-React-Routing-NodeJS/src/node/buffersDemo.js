console.log('--- Node.js Buffers Demo ---');

const rawPayload = JSON.stringify({ id: 101, name: 'Aarav Sharma', dept: 'CSE' });
const utf8Buffer = Buffer.from(rawPayload, 'utf8');
const headerBuffer = Buffer.alloc(12, 'WTN-');
const combined = Buffer.concat([headerBuffer, utf8Buffer]);

console.log('UTF-8 Byte Length:', utf8Buffer.length);
console.log('Base64 Preview:', utf8Buffer.toString('base64').slice(0, 32) + '...');
console.log('Header Buffer:', headerBuffer.toString('utf8'));
console.log('Combined Byte Length:', combined.length);
