import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';
const { classifyUserAgent } = mod;

test('edge-ts-bot-ua-classifier', () => {
  assert.equal(classifyUserAgent('Mozilla/5.0 (compatible; GPTBot/1.0)'), 'ai_scraper');
  assert.equal(classifyUserAgent('Googlebot/2.1'), 'search_crawler');
});
