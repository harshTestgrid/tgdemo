// Unit tests for js/validation.js. Run with: node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const Validation = require('../js/validation.js');

test('email', () => {
  assert.ok(Validation.isEmail('demo@shop.test'));
  assert.ok(!Validation.isEmail('demo@shop'));
  assert.ok(!Validation.isEmail('not an email'));
});

test('password', () => {
  assert.ok(Validation.isPassword('Demo@123'));
  assert.ok(!Validation.isPassword('123'));
});

test('zip', () => {
  assert.ok(Validation.isZip('12345'));
  assert.ok(Validation.isZip('380015'));
  assert.ok(!Validation.isZip('12a45'));
});

test('card number', () => {
  assert.ok(Validation.isCardNumber('4242 4242 4242 4242'));
  assert.ok(!Validation.isCardNumber('4242'));
});
