import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const CITIES = ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Pune'];
const ROOM_TYPES = ['Single', 'Double', 'Triple'];

const validationSchema = Yup.object({
  fullName: Yup.string().trim().min(3, 'Min 3 characters').max(40, 'Max 40 characters').required('Full name is required'),
  email: Yup.string().email('Valid email is required').required('Email is required'),
  phone: Yup.string().matches(/^[6-9]\d{9}$/, '10 digits starting with 6, 7, 8 or 9').required('Phone is required'),
  city: Yup.string().oneOf(CITIES).required('City is required'),
  roomType: Yup.string().oneOf(ROOM_TYPES).required('Room type is required'),
});

export default function PgForm() {
  const [summary, setSummary] = useState(null);
  const formik = useFormik({
    initialValues: { fullName: '', email: '', phone: '', city: '', roomType: '' },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      setSummary(values);
      resetForm();
    },
  });

  return (
    <section className="card">
      <h2>PG Room Allotment (Formik + Yup)</h2>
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
        <button type="submit" disabled={!(formik.isValid && formik.dirty)}>Submit</button>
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
