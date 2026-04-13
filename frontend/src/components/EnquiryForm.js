import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { Send, Loader, CheckCircle } from 'lucide-react';
import { enquiryApi } from '../utils/api';
import './EnquiryForm.css';

const schema = yup.object({
  firstName: yup.string().required('Required'),
  lastName:  yup.string().required('Required'),
  email:     yup.string().email('Invalid email').required('Required'),
  phone:     yup.string().required('Required'),
  message:   yup.string(),
  type:      yup.string().required(),
  preferredViewingDate: yup.string(),
  preferredViewingTime: yup.string(),
});

export default function EnquiryForm({ propertyId, propertyTitle, propertyAddress, agentId, agentName, source = 'website', showViewing = false }) {
  const [loading, setLoading] = useState(false);
  const [done, setDone]       = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { type: showViewing ? 'VIEWING' : 'INFO' }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await enquiryApi.submit({ ...data, propertyId, propertyTitle, propertyAddress, agentId, agentName, source });
      setDone(true);
      toast.success('Enquiry sent! The agent will be in touch soon.');
    } catch {
      toast.error('Failed to send. Please try again.');
    } finally { setLoading(false); }
  };

  if (done) return (
    <div className="enquiry-success">
      <CheckCircle size={40} className="success-icon" />
      <h4>Enquiry sent</h4>
      <p>The agent will contact you within 24 hours.</p>
    </div>
  );

  return (
    <form className="enquiry-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {propertyTitle && (
        <div className="enquiry-context">
          <strong>Enquiring about:</strong> {propertyTitle}
        </div>
      )}

      <div className="form-group">
        <label className="form-label">Enquiry type</label>
        <select className="form-select" {...register('type')}>
          <option value="VIEWING">Request a viewing</option>
          <option value="INFO">Request more information</option>
          <option value="OFFER">Make an offer</option>
          <option value="MORTGAGE">Mortgage enquiry</option>
          <option value="GENERAL">General enquiry</option>
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">First name *</label>
          <input className="form-input" placeholder="John" {...register('firstName')} />
          {errors.firstName && <span className="form-error">{errors.firstName.message}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Last name *</label>
          <input className="form-input" placeholder="Smith" {...register('lastName')} />
          {errors.lastName && <span className="form-error">{errors.lastName.message}</span>}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Email *</label>
        <input className="form-input" type="email" placeholder="john@example.com" {...register('email')} />
        {errors.email && <span className="form-error">{errors.email.message}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Phone *</label>
        <input className="form-input" placeholder="+44 7700 900000" {...register('phone')} />
        {errors.phone && <span className="form-error">{errors.phone.message}</span>}
      </div>

      {showViewing && (
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Preferred date</label>
            <input className="form-input" type="date" {...register('preferredViewingDate')} />
          </div>
          <div className="form-group">
            <label className="form-label">Preferred time</label>
            <select className="form-select" {...register('preferredViewingTime')}>
              <option value="">Any time</option>
              <option value="Morning (9am-12pm)">Morning (9am-12pm)</option>
              <option value="Afternoon (12pm-5pm)">Afternoon (12–5pm)</option>
              <option value="Evening (5pm-7pm)">Evening (5–7pm)</option>
            </select>
          </div>
        </div>
      )}

      <div className="form-group">
        <label className="form-label">Message</label>
        <textarea className="form-textarea" rows={3} placeholder="Any questions or additional details..." {...register('message')} />
      </div>

      <button type="submit" className="btn btn-green btn-lg enquiry-btn" disabled={loading}>
        {loading ? <><Loader size={16} className="spin-icon" /> Sending...</> : <><Send size={15} /> Send enquiry</>}
      </button>

      <p className="enquiry-disclaimer">
        By clicking send, you agree to your details being shared with the agent.
      </p>
    </form>
  );
}
