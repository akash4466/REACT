import { useState } from 'react';
import { useFormik } from 'formik';

const CITIES = ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Pune'];
const ROOM_TYPES = ['Single', 'Double', 'Triple'];

export default function PgForm() {
  const [summary, setSummary] = useState(null);
  const formik = useFormik({
    initialValues: { fullName: '', email: '', phone: '', city: '', roomType: '' },
    onSubmit: (values) => {
      setSummary(values);
    },
  });

  return (
    <section className="card">
      <h2>PG Room Allotment (Formik)</h2>
      <form onSubmit={formik.handleSubmit}>
        <div className="form-field">
          <label htmlFor="fullName">Full Name</label>
          <input id="fullName" {...formik.getFieldProps('fullName')} />
          {formik.touched.fullName && formik.errors.fullName && <span className="error-text">{formik.errors.fullName}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" {...formik.getFieldProps('email')} />
          {formik.touched.email && formik.errors.email && <span className="error-text">{formik.errors.email}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" {...formik.getFieldProps('phone')} />
          {formik.touched.phone && formik.errors.phone && <span className="error-text">{formik.errors.phone}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="city">City</label>
          <select id="city" {...formik.getFieldProps('city')}>
            <option value="">-- Select City --</option>
            {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {formik.touched.city && formik.errors.city && <span className="error-text">{formik.errors.city}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="roomType">Room Type</label>
          <select id="roomType" {...formik.getFieldProps('roomType')}>
            <option value="">-- Select Room Type --</option>
            {ROOM_TYPES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          {formik.touched.roomType && formik.errors.roomType && <span className="error-text">{formik.errors.roomType}</span>}
        </div>
        <button type="submit">Submit</button>
      </form>
      {summary && (
        <div className="summary-card">
          <h3>Enquiry Summary</h3>
          <p>{summary.fullName} | {summary.email} | {summary.phone} | {summary.city} | {summary.roomType}</p>
        </div>
      )}
    </section>
  );
}
