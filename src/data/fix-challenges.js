export const fixChallenges = {
  'sql-injection': {
    title: 'You broke it. Now fix it.',
    intro:
      'This is the sign-in code behind the query you bypassed. Repair the two editable lines so typed input can never become part of the SQL.',
    before: 'async function signIn(db, username, password) {',
    lines: [
      {
        key: 'sql',
        label: 'The SQL query',
        prefix: 'const sql =',
        suffix: ';',
        initial:
          "`SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`",
      },
      {
        key: 'values',
        label: 'Values sent separately',
        prefix: 'const values = [',
        suffix: '];',
        initial: '',
      },
    ],
    after: ['  const rows = await db.query(sql, values);', '  return rows.length === 1;', '}'],
    hints: [
      'The ${…} parts paste typed text straight into the SQL. The query needs a stand-in there instead.',
      'A ? is a placeholder. Write it without quotes: username = ?',
      'Each ? is filled from the values list, in order. List the two variables without quotes.',
    ],
    lesson:
      'The database now receives the query and the input separately, so a quote is just a character. Real apps also store password hashes, never plain passwords.',
  },
};
export const fixChallengeIds = Object.keys(fixChallenges);
