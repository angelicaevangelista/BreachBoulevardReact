import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evaluateFix } from '../server/fix-labs.mjs';
import { fixChallenges, fixChallengeIds } from '../src/data/fix-challenges.js';
import { findPracticeLab } from '../src/data/practice-labs.js';
const check = (sql, values = 'username, password') => evaluateFix('sql-injection', { sql, values });
const where = (a, b) => `"SELECT * FROM users WHERE username = ${a} AND password = ${b}"`;

test('every fix-it challenge has a lab and a checker that rejects its starter code', () => {
  for (const id of fixChallengeIds) {
    assert.ok(findPracticeLab(id));
    const starter = Object.fromEntries(fixChallenges[id].lines.map((l) => [l.key, l.initial]));
    const result = evaluateFix(id, starter);
    assert.equal(result.fixed, false);
    assert.equal(result.checks[0].passed, false);
  }
  assert.equal(evaluateFix('xss', {}), null);
  assert.equal(evaluateFix('constructor', {}), null);
});
test('parameterized repairs pass in either placeholder style and order', () => {
  for (const [sql, values] of [
    [where('?', '?')],
    [where('$1', '$2')],
    [where('$2', '$1'), 'password, username'],
    [
      '`select id, username from users where password = ? and username = ? limit 1;`;',
      'password, username,',
    ],
  ])
    assert.equal(check(sql, values).fixed, true, sql);
});
test('incomplete or unsafe repairs fail with a specific reason', () => {
  for (const [sql, values, reason] of [
    [
      "`SELECT * FROM users WHERE username = '${escape(username)}' AND password = ?`",
      undefined,
      /still being pasted/,
    ],
    [
      `"SELECT * FROM users WHERE username = '" + username + "' AND password = ?"`,
      undefined,
      /still being pasted/,
    ],
    [where("'?'", "'?'"), undefined, /inside quotes/],
    [where('?', '?'), "'username', 'password'", /without quotes/],
    [where('?', '?'), 'username', /exactly two/],
    [where('?', '?'), 'password, username', /locked out/],
    [where('$1', '$1'), undefined, /locked out/],
    [where('?', '$2'), undefined, /one placeholder style/],
    ['"SELECT * FROM users WHERE username = ? OR password = ?"', undefined, /both match/],
    ['"SELECT * FROM users WHERE username = ? AND password = ? OR 1=1"', undefined, /both match/],
    ['"SELECT * FROM users"', undefined, /Add a placeholder/],
    ['SELECT 1', undefined, /matching quotes/],
    ['', '', /matching quotes/],
    [{ a: 1 }, ['username'], /matching quotes/],
  ]) {
    const result = check(sql, values);
    assert.equal(result.fixed, false, String(sql));
    assert.match(result.feedback, reason);
  }
});
