import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../shared/ui';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const { t } = useTranslation();

  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <Button
        variant="ghost"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
      >
        {t('products.previous')}
      </Button>
      <span className="pagination__info">
        {t('products.page')} {currentPage} {t('products.of')} {totalPages}
      </span>
      <Button
        variant="ghost"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
      >
        {t('products.next')}
      </Button>
    </div>
  );
};

export default memo(Pagination);
