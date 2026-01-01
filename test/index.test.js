// PINWISE_CANARY_FX08_1fbeb6fed079397e
import { test } from 'node:test';
import assert from 'node:assert';
import { fixture } from '../src/index.js';
test('fixture', () => assert.equal(fixture, 'FX-08'));
