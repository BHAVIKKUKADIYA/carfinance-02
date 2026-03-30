import React from 'react';
import StepLayout from '../layout/StepLayout';
import Button from '../ui/Button';

export default function ContactDetails({ data, updateData, submitForm, prevStep, currentStep, totalSteps }) {
  const handleChange = (field, value) => {
    updateData('contactDetails', {
      ...data.contactDetails,
      [field]: value
    });
  };

  const { email, phone } = data.contactDetails;
  
  const isValidEmail = email.includes('@') && email.includes('.');
  const isValidPhone = phone.length >= 10;
  const isValid = isValidEmail && isValidPhone;

  return (
    <StepLayout
      title="Finally, what are your contact details?"
      currentStep={currentStep}
      totalSteps={totalSteps}
      onBack={prevStep}
    >
      <div className="flex flex-col gap-4 mb-8">
        <div className="form-field-group-manual">
          <label className="form-label-premium">Email Address</label>
          <div className="relative">
            <input 
              type="email" 
              className="form-input-premium" 
              placeholder="e.g. john.doe@example.com"
              value={email}
              onChange={(e) => handleChange('email', e.target.value)}
            />
            {isValidEmail && (
              <div className="checkmark-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="12" fill="#00cba0"/>
                  <path d="M7 12L10.5 15.5L18 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
          </div>
        </div>

        <div className="form-field-group-manual">
          <label className="form-label-premium">Mobile Number</label>
          <div className="relative">
            <input 
              type="tel" 
              className="form-input-premium" 
              placeholder="e.g. 07123456789"
              value={phone}
              onChange={(e) => handleChange('phone', e.target.value.replace(/\D/g, ''))}
            />
            {isValidPhone && (
              <div className="checkmark-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="12" fill="#00cba0"/>
                  <path d="M7 12L10.5 15.5L18 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="text-center mb-6">
        <p className="footer-text-standard">
          By submitting this form, you agree to our <strong>Terms and Conditions</strong> and <strong>Privacy Policy</strong>.
        </p>
      </div>

      <Button onClick={submitForm} disabled={!isValid}>
        Submit Application →
      </Button>
    </StepLayout>
  );
}
