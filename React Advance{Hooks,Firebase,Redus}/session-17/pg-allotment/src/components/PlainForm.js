import { useRef, useState } from 'react';

function PlainForm() {
  const [fullName, setFullName] = useState('');
  const phoneRef = useRef(null);
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const phone = phoneRef.current ? phoneRef.current.value : '';
    console.log({ fullName, phone });
    setSubmitted({ fullName, phone });
  };

  return (
    <section className="card">
      <h2>Quick Enquiry (Controlled + Uncontrolled)</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="plain-fullname">Full Name (Controlled)</label>
          <input
            id="plain-fullname"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Dhruv Joshi"
          />
        </div>
        <div className="form-field">
          <label htmlFor="plain-phone">Phone (Uncontrolled via useRef)</label>
          <input
            id="plain-phone"
            type="tel"
            ref={phoneRef}
            placeholder="9000012345"
          />
        </div>
        <button type="submit">Submit</button>
      </form>
      {submitted && (
        <div className="summary-card">
          <strong>Logged Enquiry:</strong> {submitted.fullName} —{' '}
          {submitted.phone}
        </div>
      )}
    </section>
  );
}

export default PlainForm;
