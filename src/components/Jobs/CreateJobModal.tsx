import React, { useState } from 'react';
import { X, Upload, MapPin, Calendar, DollarSign, Users, Briefcase, Clock, Globe, Building } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface CreateJobModalProps {
  onClose: () => void;
}

const CreateJobModal: React.FC<CreateJobModalProps> = ({ onClose }) => {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    description: '',
    type: 'part-time',
    salary: '',
    location: '',
    workSchedule: '',
    languageRequirement: 'none',
    requirements: [] as string[],
    benefits: [] as string[],
    contactEmail: '',
    contactPhone: '',
    applicationDeadline: '',
    startDate: '',
    isRemote: false,
    experienceLevel: 'entry'
  });

  const jobTypes = [
    { id: 'part-time', label: 'Part-time', icon: Clock, description: 'Flexible hours for students' },
    { id: 'internship', label: 'Internship', icon: Building, description: 'Professional experience opportunity' },
    { id: 'project', label: 'Project', icon: Briefcase, description: 'Short-term project work' }
  ];

  const languageOptions = [
    { id: 'none', label: 'No Requirement', flag: '💬' },
    { id: 'english', label: 'English', flag: '🇺🇸' },
    { id: 'korean', label: 'Korean', flag: '🇰🇷' },
    { id: 'both', label: 'Both English & Korean', flag: '🌐' }
  ];

  const commonRequirements = [
    'Customer service experience',
    'Flexible schedule',
    'Positive attitude',
    'Team player',
    'Good communication skills',
    'Computer literacy',
    'Previous work experience',
    'University student',
    'Available weekends',
    'Available evenings'
  ];

  const commonBenefits = [
    'Flexible hours',
    'Training provided',
    'Meal allowance',
    'Transportation allowance',
    'Performance bonus',
    'Career development',
    'Networking opportunities',
    'Certificate of completion',
    'Reference letter',
    'Skill development'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleRequirementToggle = (requirement: string) => {
    setFormData(prev => ({
      ...prev,
      requirements: prev.requirements.includes(requirement)
        ? prev.requirements.filter(r => r !== requirement)
        : [...prev.requirements, requirement]
    }));
  };

  const handleBenefitToggle = (benefit: string) => {
    setFormData(prev => ({
      ...prev,
      benefits: prev.benefits.includes(benefit)
        ? prev.benefits.filter(b => b !== benefit)
        : [...prev.benefits, benefit]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      alert('Please log in to create a job listing');
      return;
    }

    if (!formData.title.trim() || !formData.company.trim() || !formData.description.trim() || !formData.salary || !formData.location.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    // Here you would typically save to Firestore
    console.log('Creating job listing:', formData);
    alert('Job listing created successfully!');
    onClose();
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Post a Job</h2>
            <div className="flex items-center space-x-2 mt-2">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step <= currentStep
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
              
              {/* Job Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Job Type *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {jobTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <label
                        key={type.id}
                        className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                          formData.type === type.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="type"
                          value={type.id}
                          checked={formData.type === type.id}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <Icon className="w-6 h-6 text-gray-600 mr-3" />
                        <div>
                          <div className="font-medium text-gray-900">{type.label}</div>
                          <div className="text-sm text-gray-600">{type.description}</div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Job Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Job Title *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Part-time Barista, Frontend Developer Intern"
                  required
                />
              </div>

              {/* Company */}
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                  Company/Organization *
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Coffee Bean Cafe, TechStart Inc."
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Job Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe the role, responsibilities, and what makes this opportunity special"
                  required
                />
              </div>

              {/* Salary and Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="salary" className="block text-sm font-medium text-gray-700 mb-2">
                    Salary (₩) *
                  </label>
                  <input
                    type="number"
                    id="salary"
                    name="salary"
                    value={formData.salary}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="12000 (per hour) or 2500000 (per month)"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {formData.type === 'internship' ? 'Monthly salary' : 'Hourly rate'}
                  </p>
                </div>
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Gangnam-gu, Seoul"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Job Details */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Details</h3>
              
              {/* Work Schedule and Language */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="workSchedule" className="block text-sm font-medium text-gray-700 mb-2">
                    Work Schedule
                  </label>
                  <input
                    type="text"
                    id="workSchedule"
                    name="workSchedule"
                    value={formData.workSchedule}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 15-25 hours/week, flexible"
                  />
                </div>
                <div>
                  <label htmlFor="languageRequirement" className="block text-sm font-medium text-gray-700 mb-2">
                    Language Requirement
                  </label>
                  <select
                    id="languageRequirement"
                    name="languageRequirement"
                    value={formData.languageRequirement}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {languageOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.flag} {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Experience Level and Remote Option */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="experienceLevel" className="block text-sm font-medium text-gray-700 mb-2">
                    Experience Level
                  </label>
                  <select
                    id="experienceLevel"
                    name="experienceLevel"
                    value={formData.experienceLevel}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="entry">Entry Level</option>
                    <option value="intermediate">Some Experience</option>
                    <option value="experienced">Experienced</option>
                  </select>
                </div>
                <div className="flex items-center pt-8">
                  <input
                    type="checkbox"
                    id="isRemote"
                    name="isRemote"
                    checked={formData.isRemote}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="isRemote" className="ml-2 block text-sm text-gray-700">
                    Remote work available
                  </label>
                </div>
              </div>

              {/* Requirements */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Requirements
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {commonRequirements.map((requirement) => (
                    <label
                      key={requirement}
                      className={`flex items-center p-2 border rounded-md cursor-pointer transition-colors ${
                        formData.requirements.includes(requirement)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.requirements.includes(requirement)}
                        onChange={() => handleRequirementToggle(requirement)}
                        className="sr-only"
                      />
                      <span className="text-sm">{requirement}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Benefits & Perks
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {commonBenefits.map((benefit) => (
                    <label
                      key={benefit}
                      className={`flex items-center p-2 border rounded-md cursor-pointer transition-colors ${
                        formData.benefits.includes(benefit)
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.benefits.includes(benefit)}
                        onChange={() => handleBenefitToggle(benefit)}
                        className="sr-only"
                      />
                      <span className="text-sm">{benefit}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Contact & Timeline */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact & Timeline</h3>
              
              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    id="contactEmail"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="hiring@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="contactPhone" className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    id="contactPhone"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+82-2-123-4567"
                  />
                </div>
              </div>

              {/* Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="applicationDeadline" className="block text-sm font-medium text-gray-700 mb-2">
                    Application Deadline
                  </label>
                  <input
                    type="date"
                    id="applicationDeadline"
                    name="applicationDeadline"
                    value={formData.applicationDeadline}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    id="startDate"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Summary */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Job Listing Summary</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <p><span className="font-medium">Position:</span> {formData.title || 'Not specified'}</p>
                  <p><span className="font-medium">Company:</span> {formData.company || 'Not specified'}</p>
                  <p><span className="font-medium">Type:</span> {formData.type.charAt(0).toUpperCase() + formData.type.slice(1)}</p>
                  <p><span className="font-medium">Salary:</span> ₩{formData.salary ? Number(formData.salary).toLocaleString() : '0'} {formData.type === 'internship' ? '/month' : '/hour'}</p>
                  <p><span className="font-medium">Location:</span> {formData.location || 'Not specified'}</p>
                  {formData.requirements.length > 0 && (
                    <p><span className="font-medium">Requirements:</span> {formData.requirements.length} selected</p>
                  )}
                  {formData.benefits.length > 0 && (
                    <p><span className="font-medium">Benefits:</span> {formData.benefits.length} selected</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t border-gray-200 mt-8">
            <button
              type="button"
              onClick={currentStep === 1 ? onClose : prevStep}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              {currentStep === 1 ? 'Cancel' : 'Previous'}
            </button>
            
            {currentStep < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-md hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
              >
                Post Job
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateJobModal;
