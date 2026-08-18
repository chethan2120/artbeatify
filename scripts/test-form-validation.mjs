// Run: node scripts/test-form-validation.mjs
// Mirrors cleanName/cleanPhone in lib/useEnquiry.ts (a 'use client' module Node can't import directly).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const cleanName = (v) => v.replace(/[^\p{L}\s'-]/gu, '');
const cleanPhone = (v) => v.replace(/\D/g, '').slice(0, 10);

assert.equal(cleanName('Daksh123 Sharma45'), 'Daksh Sharma');
assert.equal(cleanName("O'Neil-Roy"), "O'Neil-Roy");
assert.equal(cleanPhone('9876543210999'), '9876543210');
assert.equal(cleanPhone('abc98765-43210'), '9876543210');

const src = readFileSync(new URL('../lib/useEnquiry.ts', import.meta.url), 'utf8');
assert.ok(src.includes(String.raw`/[^\p{L}\s'-]/gu`), 'cleanName regex drifted from this test');
assert.ok(src.includes(String.raw`/\D/g`) && src.includes('slice(0, 10)'), 'cleanPhone drifted from this test');

console.log('form validation ok');
