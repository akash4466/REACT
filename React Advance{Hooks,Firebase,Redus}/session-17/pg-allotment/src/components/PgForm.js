import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const CITIES = ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Pune'];
const ROOM_TYPES = ['Single', 'Double', 'Triple'];

const validationSchema = Yup.object({
  fullName: Yup.string()
    .trim()
    .min(3, 'Full name must be at least 3 characters')
    .max(40, 'Full name must be at most 40 characters')
    .required('Full name is required'),
  email: Yup.string()
    .email('Enter a valid email address')
    .required('Email is required'),
  phone: Yup.string()
    .matches(
      /^[6-9]\d{9}$/,
      'Phone must be 10 digits starting with 6, 7, 8, or 9'
    )
    .required('Phone number is required'),
  city: Yup.string()
    .oneOf(CITIES, 'Select a valid city')
    .required('City is required'),
  roomType: Yup.string()
    .oneOf(ROOM_TYPES, 'Select a valid room type')
    .required('Room type is required'),
});

function PgForm() {
  const [summary, setSummary] = useState(null);

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      phone: '',
      city: '',
      roomType: '',
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      setSummary(values);
      resetForm();
    },
  });

  return (
    <section className="card">
      <h2>PG Room Allotment Form (Formik + Yup)</h2>
      <form onSubmit={formik.handleSubmit}>
        <div className="form-field">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            {...formik.getFieldProps('fullName')}
          />
          {formik.touched.fullName && formik.errors.fullName && (
            <span className="error-text">{formik.errors.fullName}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" {...formik.getFieldProps('email')} />
          {formik.touched.email && formik.errors.email && (
            <span className="error-text">{formik.errors.email}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" type="tel" {...formik.getFieldProps('phone')} />
          {formik.touched.phone && formik.errors.phone && (
            <span className="error-text">{formik.errors.phone}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="city">City</label>
          <select id="city" {...formik.getFieldProps('city')}>
            <option value="">-- Select City --</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {formik.touched.city && formik.errors.city && (
            <span className="error-text">{formik.errors.city}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="roomType">Room Type</label>
          <select id="roomType" {...formik.getFieldProps('roomType')}>
            <option value="">-- Select Room Type --</option>
            {ROOM_TYPES.map((room) => (
              <option key={room} value={room}>
                {room}
              </option>
            ))}
          </select>
          {formik.touched.roomType && formik.errors.roomType && (
            <span className="error-text">{formik.errors.roomType}</span>
          )}
        </div>

        <button
          type="submit"
          disabled={!(formik.isValid && formik.dirty)}
        >
          Submit Allotment Enquiry
        </button>
      </form>

      {summary && (
        <div className="summary-card">
          <h3>Submitted PG Enquiry</h3>
          <p>Name: {summary.fullName}</p>
          <p>Email: {summary.email}</p>
          <p>Phone: {summary.phone}</p>
          <p>City: {summary.city}</p>
          <p>Room Type: {summary.roomType}</p>
        </div>
      )}
    </section>
  );
}

export default PgForm;
