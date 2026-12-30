import React, { useState } from 'react';
import ExamResults from '../../components/ExamResults';
import LabPage from '../../components/labs/LabPage';
export default function UnionSql() {
  const [examQuery, setExamQuery] = useState(''),
    [submittedQuery, setSubmittedQuery] = useState(null);
  return (
    <LabPage
      title="An extra row in the results"
      category="Union-based SQL Injection"
      summary="A student portal pastes your search into its query. The records are fictional."
      site="students.lab.invalid/results"
      steps={[
        'Search for Biology and read the normal result.',
        "Search for ' UNION SELECT 4, 'Admin Access'--",
        'A row that was never part of the exam results appears.',
      ]}
      lesson="Parameterized queries keep the search as data, so UNION is just a word someone typed."
      next={['Take on the login lab', '/practice/sql-injection']}
    >
      <h2>Welcome, Jane Doe</h2>
      <ul className="lab-cards" aria-label="Your grades">
        {[
          ['Advanced Mathematics', 'A'],
          ['Introduction to Programming', 'B'],
          ['Biology 101', 'A'],
        ].map(([course, grade]) => (
          <li key={course}>
            <strong>{course}</strong>
            <span>{grade}</span>
          </li>
        ))}
      </ul>
      <form
        id="examResultsForm"
        className="bb-form"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmittedQuery(examQuery);
        }}
      >
        <div className="bb-field">
          <label htmlFor="examQuery">Search past exam results</label>
          <input
            type="text"
            id="examQuery"
            name="examQuery"
            autoComplete="off"
            placeholder="Biology, Spring 2023…"
            required
            value={examQuery}
            onChange={(event) => setExamQuery(event.target.value)}
          />
        </div>
        <button type="submit" className="bb-button bb-button-primary">
          Search
        </button>
      </form>
      <div id="examResults" aria-live="polite">
        <ExamResults query={submittedQuery} />
      </div>
    </LabPage>
  );
}
