/**
 * Enquiry form.
 * Accessible, validated contact form with a demo submission flow.
 * Replace the setTimeout block in `handleSubmit` with a real API/WhatsApp call.
 */

import { useState } from 'react'
import { Check, ArrowUpRight } from 'lucide-react'
import Button from './Button'
import AvailabilityNotice from './AvailabilityNotice'

const initialValues = {
  name: '',
  phone: '',
  email: '',
  garmentType: '',
  designDescription: '',
  preferredColours: '',
  desiredDate: '',
  referenceImage: '',
  additionalNotes: '',
}

export default function EnquiryForm({
  onSubmit,
  defaultGarment = '',
  defaultDesign = '',
}) {
  const [values, setValues] = useState(() => ({
    ...initialValues,
    garmentType: defaultGarment,
    designDescription: defaultDesign,
  }))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // idle | submitting | success

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!values.phone.trim()) next.phone = 'Please enter your phone number.'
    else if (!/^[\d\s\-\+\(\)]{7,}$/.test(values.phone)) {
      next.phone = 'Please enter a valid phone number.'
    }
    if (!values.garmentType.trim()) {
      next.garmentType = 'Please tell us the type of work or garment.'
    }
    if (!values.designDescription.trim()) {
      next.designDescription = 'Please describe your design idea.'
    }
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('submitting')

    // Demo submission flow — no backend connected yet.
    setTimeout(() => {
      setStatus('success')
      if (onSubmit) onSubmit(values)
    }, 1100)
  }

  if (status === 'success') {
    return (
      <div className="enquiry-form">
        <div className="enquiry-success">
          <span className="enquiry-success__icon" aria-hidden="true">
            <Check size={26} strokeWidth={2.2} />
          </span>
          <h3 className="enquiry-success__title">
            Thank you, {values.name.split(' ')[0]}.
          </h3>
          <p className="enquiry-success__text">
            Your enquiry has been received. We will review your design details
            and get back to you about availability. Because each piece is made by
            hand, your order is confirmed only after we discuss your
            requirements and confirm a slot.
          </p>
          <button
            className="btn btn--secondary"
            type="button"
            onClick={() => {
              setValues({
                ...initialValues,
                garmentType: defaultGarment,
                designDescription: defaultDesign,
              })
              setErrors({})
              setStatus(null)
            }}
          >
            Send another enquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="name">
            Name <span className="field-required">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            placeholder="Your full name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="phone">
            Phone number <span className="field-required">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
            required
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="field-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email address (optional)</label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </div>

        <div className="form-field">
          <label htmlFor="garmentType">
            Type of work or garment <span className="field-required">*</span>
          </label>
          <input
            id="garmentType"
            name="garmentType"
            type="text"
            value={values.garmentType}
            onChange={handleChange}
            placeholder="Blouse, kurta, co-ord set, dupatta…"
            required
            aria-invalid={!!errors.garmentType}
            aria-describedby={
              errors.garmentType ? 'garmentType-error' : undefined
            }
          />
          {errors.garmentType && (
            <p id="garmentType-error" className="field-error">
              {errors.garmentType}
            </p>
          )}
        </div>

        <div className="form-field form-field--full">
          <label htmlFor="designDescription">
            Your design idea <span className="field-required">*</span>
          </label>
          <textarea
            id="designDescription"
            name="designDescription"
            value={values.designDescription}
            onChange={handleChange}
            placeholder="Describe the design, motifs, colours or embroidery you envision."
            rows="4"
            required
            aria-invalid={!!errors.designDescription}
            aria-describedby={
              errors.designDescription ? 'designDescription-error' : undefined
            }
          />
          {errors.designDescription && (
            <p id="designDescription-error" className="field-error">
              {errors.designDescription}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="preferredColours">Preferred colours</label>
          <input
            id="preferredColours"
            name="preferredColours"
            type="text"
            value={values.preferredColours}
            onChange={handleChange}
            placeholder="e.g. ivory, gold, sage"
          />
        </div>

        <div className="form-field">
          <label htmlFor="desiredDate">Desired completion date</label>
          <input
            id="desiredDate"
            name="desiredDate"
            type="date"
            value={values.desiredDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-field form-field--full">
          <label htmlFor="referenceImage">Reference image link (optional)</label>
          <input
            id="referenceImage"
            name="referenceImage"
            type="url"
            value={values.referenceImage}
            onChange={handleChange}
            placeholder="https://example.com/reference.jpg"
          />
        </div>

        <div className="form-field form-field--full">
          <label htmlFor="additionalNotes">Anything else? (optional)</label>
          <textarea
            id="additionalNotes"
            name="additionalNotes"
            value={values.additionalNotes}
            onChange={handleChange}
            placeholder="Any other details you would like to share."
            rows="3"
          />
        </div>
      </div>

      <AvailabilityNotice small />

      <div className="form-actions">
        <Button
          type="submit"
          variant="primary"
          disabled={status === 'submitting'}
          className="btn--block btn--large"
        >
          {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
          {status !== 'submitting' && (
            <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
          )}
        </Button>
      </div>
    </form>
  )
}
