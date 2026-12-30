// Checks a learner's repair by reading its text. Submitted code is never executed.
const PLACEHOLDER = String.raw`(\?|\$[12])`;
const QUERY = new RegExp(
  String.raw`^select\s+(?:\*|\w+(?:\s*,\s*\w+)*)\s+from\s+users\s+where\s+(username|password)\s*=\s*${PLACEHOLDER}\s+and\s+(username|password)\s*=\s*${PLACEHOLDER}(?:\s+limit\s+[12])?$`,
  'i'
);
const text = (value) => (typeof value === 'string' ? value.slice(0, 1024).trim() : '');

function readSql(source) {
  let sql = source.replace(/;\s*$/, '').trim();
  const quote = sql[0];
  if (!['"', "'", '`'].includes(quote) || sql.length < 2 || sql.at(-1) !== quote)
    return { error: 'Keep the query inside matching quotes or backticks so it stays a string.' };
  sql = sql.slice(1, -1);
  if (
    (quote === '`' && sql.includes('${')) ||
    new RegExp(`${quote}\\s*\\+|\\+\\s*${quote}`).test(sql)
  )
    return {
      unsafe: true,
      error:
        'Typed input is still being pasted into the SQL. Quotes or escaping around it are easy to get wrong. Use a placeholder instead.',
    };
  if (sql.includes(quote)) return { error: 'There is an extra quote inside the query string.' };
  sql = sql.trim().replace(/;$/, '').trim();
  if (/(['"])\s*(?:\?|\$\d)\s*\1/.test(sql))
    return {
      error: 'A placeholder inside quotes is just text. Remove the quotes around the placeholder.',
    };
  if (!/\?|\$\d/.test(sql))
    return { error: 'Add a placeholder, such as ?, where each typed value belongs.' };
  const match = sql.match(QUERY);
  if (!match || match[1].toLowerCase() === match[3].toLowerCase())
    return {
      error:
        'Keep the original checks: the username AND the password must both match a placeholder.',
    };
  const slots = [match[2], match[4]];
  if ((slots[0] === '?') !== (slots[1] === '?'))
    return { error: 'Use one placeholder style: either ? for both, or $1 and $2.' };
  return {
    columns: [match[1].toLowerCase(), match[3].toLowerCase()],
    indexes: slots.map((slot, index) => (slot === '?' ? index : Number(slot[1]) - 1)),
  };
}

function checkSqlInjection(input) {
  const query = readSql(text(input.sql));
  const values = text(input.values)
    .replace(/,\s*$/, '')
    .split(',')
    .map((value) => value.trim());
  let error = query.error,
    signIn = null;
  if (!error) {
    if (values.some((value) => /^['"`]/.test(value)))
      error = 'Quotes turn a variable name into fixed text. List the variables without quotes.';
    else if (values.length !== 2 || values.some((v) => !['username', 'password'].includes(v)))
      error = 'Send exactly two values with the query: the username and password variables.';
    else {
      signIn = query.columns.every((column, i) => values[query.indexes[i]] === column);
      if (!signIn)
        error =
          'The attack is blocked, but real users are locked out too. Each value must line up with its own placeholder.';
    }
  }
  const separated = query.error ? (query.unsafe ? false : null) : true;
  return {
    fixed: !error,
    feedback: error || 'Fixed! The attack fails and real users can still sign in.',
    checks: [
      { label: 'Typed input stays out of the SQL', passed: separated },
      {
        label: "The ' OR '1'='1 attack is blocked",
        passed: separated === false ? false : signIn === null ? null : true,
      },
      { label: 'A real user can still sign in', passed: signIn },
    ],
  };
}
const checkers = { 'sql-injection': checkSqlInjection };
export function evaluateFix(id, input = {}) {
  if (!Object.hasOwn(checkers, id)) return null;
  return { success: true, ...checkers[id](input || {}) };
}
