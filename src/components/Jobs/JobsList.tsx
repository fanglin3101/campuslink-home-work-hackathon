import React, { useState } from 'react';
import { MapPin, Calendar, DollarSign, Clock, Building, Filter, Plus, Heart, Star } from 'lucide-react';
import { jobListings } from '../../data/jobsData';
import { useAuth } from '../../contexts/AuthContext';
import JobDetails from './JobDetails';

interface JobsListProps {
  onCreateListing: () => void;
}

// Updated interface to match the data structure
interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'internship' | 'freelance';
  salary: string;
  description: string;
  requirements: string[];
  benefits: string[];
  contact: string;
  postedBy: string;
  postedDate: string;
  university: string;
  logo?: string;
}

const JobsList: React.FC<JobsListProps> = ({ onCreateListing }) => {
  const { user } = useAuth();
  const [filters, setFilters] = useState({
    type: 'all',
    location: 'all',
    university: 'all',
    salaryRange: 'all'
  });
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'full-time': return 'bg-green-100 text-green-800';
      case 'part-time': return 'bg-blue-100 text-blue-800';
      case 'internship': return 'bg-purple-100 text-purple-800';
      case 'freelance': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleViewDetails = (job: JobListing) => {
    setSelectedJob(job);
  };

  const handleBackToList = () => {
    setSelectedJob(null);
  };

  const handleSaveJob = (jobId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    
    if (!user) {
      alert('Please log in to save jobs');
      return;
    }

    const newSavedJobs = new Set(savedJobs);
    if (savedJobs.has(jobId)) {
      newSavedJobs.delete(jobId);
      alert('Job removed from saved items');
    } else {
      newSavedJobs.add(jobId);
      alert('Job saved successfully!');
    }
    setSavedJobs(newSavedJobs);
  };

  // Filter jobs based on current filters
  const filteredJobs = jobListings.filter(job => {
    if (filters.type !== 'all' && job.type !== filters.type) return false;
    if (filters.university !== 'all' && !job.university.toLowerCase().includes(filters.university.toLowerCase())) return false;
    if (filters.location !== 'all' && !job.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    
    if (filters.salaryRange !== 'all') {
      const salary = job.salary.toLowerCase();
      switch (filters.salaryRange) {
        case 'under-2000000':
          if (salary.includes('3,000,000') || salary.includes('2,500,000') || salary.includes('2,600,000') || salary.includes('2,700,000') || salary.includes('2,800,000') || salary.includes('2,900,000')) return false;
          break;
        case '2000000-3000000':
          if (!salary.includes('2,') && !salary.includes('3,')) return false;
          break;
        case 'over-3000000':
          if (!salary.includes('3,') && !salary.includes('4,') && !salary.includes('5,')) return false;
          break;
      }
    }
    
    return true;
  });

  // Show details view if a job is selected
  if (selectedJob) {
    return <JobDetails job={selectedJob} onBack={handleBackToList} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Jobs</h1>
          <p className="text-gray-600 mt-2">Discover student-friendly job opportunities</p>
          <p className="text-sm text-blue-600 mt-1">{filteredJobs.length} jobs available</p>
        </div>
        <button
          onClick={onCreateListing}
          className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Post Job</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="internship">Internship</option>
              <option value="freelance">Freelance</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <select
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Locations</option>
              <option value="seoul">Seoul</option>
              <option value="daejeon">Daejeon</option>
              <option value="incheon">Incheon</option>
              <option value="bundang">Bundang</option>
              <option value="suwon">Suwon</option>
              <option value="remote">Remote</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">University</label>
            <select
              value={filters.university}
              onChange={(e) => setFilters({ ...filters, university: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Universities</option>
              <option value="seoul national">Seoul National University</option>
              <option value="yonsei">Yonsei University</option>
              <option value="korea">Korea University</option>
              <option value="kaist">KAIST</option>
              <option value="ewha">Ewha Womans University</option>
              <option value="hanyang">Hanyang University</option>
              <option value="sogang">Sogang University</option>
              <option value="hongik">Hongik University</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range</label>
            <select
              value={filters.salaryRange}
              onChange={(e) => setFilters({ ...filters, salaryRange: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Salaries</option>
              <option value="under-2000000">Under ₩2,000,000</option>
              <option value="2000000-3000000">₩2,000,000 - ₩3,000,000</option>
              <option value="over-3000000">Over ₩3,000,000</option>
            </select>
          </div>
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map((job) => (
          <div key={job.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 cursor-pointer" onClick={() => handleViewDetails(job)}>
            {/* Header */}
            <div className="p-6 pb-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {job.logo ? (
                    <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-lg object-cover" />
                  ) : (
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <Building className="w-6 h-6 text-white" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                    <p className="text-sm text-gray-600">{job.company}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => handleSaveJob(job.id, e)}
                  className={`p-2 rounded-full transition-colors ${
                    savedJobs.has(job.id)
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${savedJobs.has(job.id) ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="flex items-center space-x-2 mb-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(job.type)}`}>
                  {job.type.charAt(0).toUpperCase() + job.type.slice(1)}
                </span>
                <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                  {job.salary}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{job.description}</p>

              {/* Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>Posted {job.postedDate}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Building className="w-4 h-4 mr-2" />
                  <span>{job.university}</span>
                </div>
              </div>

              {/* Requirements */}
              <div className="flex flex-wrap gap-1 mb-4">
                {job.requirements.slice(0, 3).map((req) => (
                  <span key={req} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md">
                    {req}
                  </span>
                ))}
                {job.requirements.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                    +{job.requirements.length - 3} more
                  </span>
                )}
              </div>

              {/* Benefits */}
              <div className="flex flex-wrap gap-1 mb-4">
                {job.benefits.slice(0, 2).map((benefit) => (
                  <span key={benefit} className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-md">
                    {benefit}
                  </span>
                ))}
                {job.benefits.length > 2 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                    +{job.benefits.length - 2} more
                  </span>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-medium">
                      {job.postedBy.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600">{job.postedBy}</span>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleViewDetails(job);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 text-sm"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Building className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
          <p className="text-gray-600">Try adjusting your filters to see more results.</p>
        </div>
      )}
    </div>
  );
};

export default JobsList;
