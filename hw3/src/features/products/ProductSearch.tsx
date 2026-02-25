import React, { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useDebounce } from './useDebounce';

interface ProductSearchProps {
  onSearch: (query: string) => void;
}

const ProductSearch: React.FC<ProductSearchProps> = ({ onSearch }) => {
  const { t } = useTranslation();
  const [value, setValue] = useState('');

  const debouncedSearch = useDebounce(onSearch, 400);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setValue(e.target.value);
      debouncedSearch(e.target.value);
    },
    [debouncedSearch]
  );

  return (
    <div className="product-search">
      <input
        type="search"
        className="input product-search__input"
        placeholder={t('products.search')}
        value={value}
        onChange={handleChange}
        aria-label={t('products.search')}
      />
    </div>
  );
};

export default ProductSearch;
