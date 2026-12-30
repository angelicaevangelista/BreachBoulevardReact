import React, { useState } from 'react';
import LabPage from '../../components/labs/LabPage';
const products = [
  ['Laptop', '$999'],
  ['Headphones', '$199'],
  ['Mouse', '$49'],
  ['Smartphone', '$699'],
  ['Keyboard', '$89'],
];
export function searchProducts(search) {
  if (search.includes("'"))
    return {
      error: `Database error near "${search}"\nQuery: SELECT name, price FROM shop_products WHERE name LIKE '%${search}%'\nServer: TrainingDB 5.7 (user: shop_admin)`,
    };
  return {
    items: products.filter(([name]) => name.toLowerCase().includes(search.trim().toLowerCase())),
  };
}
export default function ErrorSql() {
  const [search, setSearch] = useState(''),
    [result, setResult] = useState({ items: products });
  return (
    <LabPage
      title="An error that says too much"
      category="Error-based SQL Injection"
      summary="ShopNow shows raw database errors to its visitors. The database here is simulated."
      site="shopnow.lab.invalid"
      steps={[
        'Search for Laptop.',
        "Add a single quote: Laptop'",
        'Read the error. It reveals the table name, the query, and the database user.',
      ]}
      lesson="Use parameterized queries. Show visitors a plain message and keep the details in private logs."
      next={['Try union-based injection', '/labs/union-sql']}
    >
      <h2>ShopNow</h2>
      <form
        id="searchForm"
        className="bb-form"
        onSubmit={(event) => {
          event.preventDefault();
          setResult(searchProducts(search));
        }}
      >
        <div className="bb-field">
          <label htmlFor="search">Search for products</label>
          <input
            id="search"
            maxLength={200}
            autoComplete="off"
            placeholder="Laptop, Headphones, Smartphone…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <button type="submit" className="bb-button bb-button-primary">
          Search
        </button>
      </form>
      <div id="results" aria-live="polite">
        {result.error ? (
          <pre className="lab-error">{result.error}</pre>
        ) : result.items.length ? (
          <ul className="lab-cards">
            {result.items.map(([name, price]) => (
              <li key={name}>
                <strong>{name}</strong>
                <span>{price}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </LabPage>
  );
}
