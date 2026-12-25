import os from 'node:os';
import path from 'node:path';
import { calculatePercentage, classifyGrade } from './studentMath.js';

const pct = calculatePercentage(442, 500);
console.log('--- Node.js Modules Demo ---');
console.log('Custom module -> percentage:', pct, 'grade:', classifyGrade(pct));
console.log('Built-in os.platform():', os.platform(), '| CPUs:', os.cpus().length);
console.log('Built-in path.basename():', path.basename(import.meta.url));
