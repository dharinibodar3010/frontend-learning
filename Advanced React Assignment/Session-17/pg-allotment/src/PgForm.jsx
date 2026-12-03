
import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

function PgForm() {
  const [summary, setSummary] = useState(null);

  const validationSchema = Yup.object({
    fullName: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .max(40, "Name must be less than 40 characters")
      .required("Full name is required"),

    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),

    phone: Yup.string()
      .matches(
        /^[6-9][0-9]{9}$/,
        "Phone must be 10 digits starting with 6, 7, 8 or 9"
      )
      .required("Phone is required"),

    city: Yup.string()
      .required("City is required"),

    roomType: Yup.string()
      .required("Room type is required")
  });

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      phone: "",
      city: "",
      roomType: ""
    },

    validationSchema,

    onSubmit: (values, { resetForm }) => {
      setSummary(values);
      resetForm();
    }
  });

  return (
    <div className="form-container">
      <h2>PG Room Enquiry - Formik Form</h2>

      <form onSubmit={formik.handleSubmit}>

        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter full name"
          {...formik.getFieldProps("fullName")}
        />
        {formik.touched.fullName && formik.errors.fullName && (
          <p className="error">{formik.errors.fullName}</p>
        )}

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          {...formik.getFieldProps("email")}
        />
        {formik.touched.email && formik.errors.email && (
          <p className="error">{formik.errors.email}</p>
        )}

        <label>Phone</label>
        <input
          type="text"
          placeholder="Enter phone number"
          {...formik.getFieldProps("phone")}
        />
        {formik.touched.phone && formik.errors.phone && (
          <p className="error">{formik.errors.phone}</p>
        )}

        <label>City</label>
        <select {...formik.getFieldProps("city")}>
          <option value="">Select City</option>
          <option value="Ahmedabad">Ahmedabad</option>
          <option value="Surat">Surat</option>
          <option value="Vadodara">Vadodara</option>
          <option value="Rajkot">Rajkot</option>
          <option value="Pune">Pune</option>
        </select>
        {formik.touched.city && formik.errors.city && (
          <p className="error">{formik.errors.city}</p>
        )}

        <label>Room Type</label>
        <select {...formik.getFieldProps("roomType")}>
          <option value="">Select Room Type</option>
          <option value="Single">Single</option>
          <option value="Double">Double</option>
          <option value="Triple">Triple</option>
        </select>
        {formik.touched.roomType && formik.errors.roomType && (
          <p className="error">{formik.errors.roomType}</p>
        )}

        <button
          type="submit"
          disabled={!formik.isValid || !formik.dirty}
        >
          Submit
        </button>

      </form>

      {summary && (
        <div className="summary-card">
          <h2>Enquiry Summary</h2>

          <p><strong>Full Name:</strong> {summary.fullName}</p>
          <p><strong>Email:</strong> {summary.email}</p>
          <p><strong>Phone:</strong> {summary.phone}</p>
          <p><strong>City:</strong> {summary.city}</p>
          <p><strong>Room Type:</strong> {summary.roomType}</p>
        </div>
      )}
    </div>
  );
}

export default PgForm;
