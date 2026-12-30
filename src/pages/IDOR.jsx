import React, { useState } from 'react';
import LabPage from '../components/labs/LabPage';
const orders = {
  2001: { owner: 'You', item: 'Honeycomb notebook', address: '12 Clover Lane' },
  2002: { owner: 'Mira (fictional)', item: 'Festival lantern', address: '7 Marigold Street' },
  2003: { owner: 'Theo (fictional)', item: 'Tiny telescope', address: '30 Fern Avenue' },
};
export default function Idor() {
  const [id, setId] = useState('2001'),
    [shown, setShown] = useState('2001');
  const order = Object.hasOwn(orders, shown) ? orders[shown] : null;
  return (
    <LabPage
      title="Whose order is this?"
      category="Insecure Direct Object References"
      summary="You are signed in and looking at your own order. The shop only checks the order number."
      site={`shop.lab.invalid/orders/${shown}`}
      steps={[
        'Look at your order, number 2001.',
        'Change the number to 2002 and open it.',
        'You can now read someone else’s address. Nothing checked who owns the order.',
      ]}
      lesson="Check on the server that the signed-in person owns the record, every time. Hard-to-guess IDs are not permission."
      next={['Take on the full lab', '/practice/idor']}
    >
      <h2>Order lookup</h2>
      <form
        className="bb-form"
        onSubmit={(event) => {
          event.preventDefault();
          setShown(id.trim());
        }}
      >
        <div className="bb-field">
          <label htmlFor="orderId">Order number</label>
          <input
            id="orderId"
            inputMode="numeric"
            maxLength={8}
            value={id}
            onChange={(event) => setId(event.target.value)}
          />
        </div>
        <button type="submit" className="bb-button bb-button-primary">
          Open order
        </button>
      </form>
      <div id="orderResult" className="lab-result" aria-live="polite">
        {order ? (
          <dl>
            <dt>Customer</dt>
            <dd>{order.owner}</dd>
            <dt>Item</dt>
            <dd>{order.item}</dd>
            <dt>Address</dt>
            <dd>{order.address}</dd>
          </dl>
        ) : (
          <p>No order has that number.</p>
        )}
      </div>
    </LabPage>
  );
}
