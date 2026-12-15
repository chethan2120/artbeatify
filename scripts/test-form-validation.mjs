// Run: node scripts/test-form-validation.mjs
// Mirrors cleanName/cleanPhone in lib/useEnquiry.ts (a 'use client' module Node can't import directly).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const cleanName = (v) => v.replace(/[^\p{L}\p{M}\s'’.-]/gu, '');
const cleanPhone = (v) => {
  const digits = v.replace(/\D/g, '');
  return (digits.length > 10 ? digits.replace(/^(?:(?:00)?91|0)/, '') : digits).slice(0, 10);
};

assert.equal(cleanName('Daksh123 Sharma45'), 'Daksh Sharma');
assert.equal(cleanName("O'Neil-Roy"), "O'Neil-Roy");
assert.equal(cleanName('মনমিতা দত্ত'), 'মনমিতা দত্ত');
assert.equal(cleanName('A. M. D’Souza'), 'A. M. D’Souza');
assert.equal(cleanPhone('+91 98765 43210'), '9876543210');
assert.equal(cleanPhone('09876543210'), '9876543210');
assert.equal(cleanPhone('9198765432'), '9198765432'); // a real number that starts with 91
assert.equal([...'919876543210'].reduce((v, d) => cleanPhone(v + d), ''), '9876543210'); // typed key by key
assert.equal(cleanPhone('9876543210999'), '9876543210');
assert.equal(cleanPhone('abc98765-43210'), '9876543210');

const src = readFileSync(new URL('../lib/useEnquiry.ts', import.meta.url), 'utf8');
assert.ok(src.includes(String.raw`/[^\p{L}\p{M}\s'’.-]/gu`), 'cleanName regex drifted from this test');
assert.ok(src.includes(String.raw`/^(?:(?:00)?91|0)/`) && src.includes(String.raw`/\D/g`) && src.includes('slice(0, 10)'), 'cleanPhone drifted from this test');

console.log('form validation ok');
