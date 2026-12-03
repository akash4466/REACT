import { useRef, useState } from 'react';

export default function PlainForm() {
  const [fullName, setFullName] = useState('');
  const phoneRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ fullName, phone: phoneRef.current?.value || '' });
  };

  return (
    <section className="card">
      <h2>PG Room Enquiry (PlainForm)</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="plain-name">Full Name</label>
          <input id="plain-name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Dhruv Joshi" />
        </div>
        <div className="form-field">
          <label htmlFor="plain-phone">Phone</label>
          <input id="plain-phone" ref={phoneRef} placeholder="9000012345" />
        </div>
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}
