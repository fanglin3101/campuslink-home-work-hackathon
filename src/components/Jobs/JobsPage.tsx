import React, { useState } from 'react';
import JobsList from './JobsList';
import CreateJobModal from './CreateJobModal';

const JobsPage: React.FC = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handleCreateListing = () => {
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
  };

  return (
    <>
      <JobsList onCreateListing={handleCreateListing} />
      {showCreateModal && (
        <CreateJobModal onClose={handleCloseModal} />
      )}
    </>
  );
};

export default JobsPage;
