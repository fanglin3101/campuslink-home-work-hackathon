import React, { useState } from 'react';
import HousingList from './HousingList';
import CreateListingModal from './CreateListingModal';

const HousingPage: React.FC = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleCreateListing = () => {
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
  };

  const handleListingCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <>
      <HousingList 
        onCreateListing={handleCreateListing} 
        refreshTrigger={refreshTrigger}
      />
      {showCreateModal && (
        <CreateListingModal 
          onClose={handleCloseModal}
          onSuccess={handleListingCreated}
        />
      )}
    </>
  );
};

export default HousingPage;
