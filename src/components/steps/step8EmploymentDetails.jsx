import React from 'react';
import StepLayout from '../layout/StepLayout';
import Button from '../ui/Button';

export default function EmploymentDetails({ data, updateData, nextStep, prevStep, currentStep, totalSteps }) {
  
  const handleChange = (field, value) => {
    updateData('employmentDetails', {
      ...data.employmentDetails,
      [field]: value
    });
  };

  const { jobTitle, employerName, workLocation } = data.employmentDetails;
  
  const isSelfOrArmed = data.employmentStatus === 'Self-Employed' || data.employmentStatus === 'Armed Forces';

  const handleContinue = () => {
    if (isSelfOrArmed) {
      if (jobTitle && workLocation) nextStep();
    } else {
      if (jobTitle && employerName && workLocation) nextStep();
    }
  };

  const isValid = isSelfOrArmed 
    ? (jobTitle.trim() && workLocation.trim())
    : (jobTitle.trim() && employerName.trim() && workLocation.trim());

  return (
    <StepLayout
      title={isSelfOrArmed ? "What's your current job title?" : "Provide your current employment details:"}
      currentStep={currentStep}
      totalSteps={totalSteps}
      onBack={prevStep}
    >
      <button type="button" className="title-link-btn">
        <span>›</span> Why do we ask this?
      </button>

      <div className="form-fields-container">
        <div className="form-field-group-manual">
          <label className="form-label-premium">Job Title</label>
          <div className="relative">
            <input 
              type="text" 
              className="form-input-premium" 
              placeholder="e.g. Software Engineer"
              value={jobTitle}
              onChange={(e) => handleChange('jobTitle', e.target.value)}
            />
            {jobTitle.trim().length > 2 && (
              <div className="checkmark-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="12" fill="#00cba0"/>
                  <path d="M7 12L10.5 15.5L18 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
          </div>
        </div>

        {!isSelfOrArmed && (
          <div className="form-field-group-manual">
            <label className="form-label-premium">Employer Name</label>
            <div className="relative">
              <input 
                type="text" 
                className="form-input-premium" 
                placeholder="e.g. Tech Corp Ltd"
                value={employerName}
                onChange={(e) => handleChange('employerName', e.target.value)}
              />
              {employerName.trim().length > 2 && (
                <div className="checkmark-wrapper">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="12" fill="#00cba0"/>
                    <path d="M7 12L10.5 15.5L18 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="form-field-group-manual">
          <label className="form-label-premium">
            {isSelfOrArmed ? "City/Town of Workplace" : "Work Location (City)"}
          </label>
          <div className="relative">
            <input 
              type="text" 
              className="form-input-premium" 
              placeholder={isSelfOrArmed ? "" : "e.g. London"}
              value={workLocation}
              onChange={(e) => handleChange('workLocation', e.target.value)}
            />
            {workLocation.trim().length > 2 && (
              <div className="checkmark-wrapper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="12" fill="#00cba0"/>
                  <path d="M7 12L10.5 15.5L18 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
          </div>
          {isSelfOrArmed && <span className="form-helper-text">e.g. Manchester</span>}
        </div>
      </div>
      
      <Button onClick={handleContinue} disabled={!isValid}>
        Continue
      </Button>
    </StepLayout>
  );
}
