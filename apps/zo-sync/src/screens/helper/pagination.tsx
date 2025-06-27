import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const handlePrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="pagination-controls">
      <span
        className={`pagination-arrow ${currentPage === 1 ? 'disabled' : ''}`}
        onClick={handlePrevious}
      >
        &lt;
      </span>
      <span
        className={`pagination-arrow ${
          currentPage === totalPages ? 'disabled' : ''
        }`}
        onClick={handleNext}
      >
        &gt;
      </span>
      <span>{`${currentPage} - ${totalPages}`}</span>
    </div>
  );
};

export default Pagination;
