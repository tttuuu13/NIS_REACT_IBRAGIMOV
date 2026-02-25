import React, { useState, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetProductsQuery } from '../../entities/product';
import { ProductCard } from '../../entities/product';
import { ProductSearch, Pagination } from '../../features/products';
import { useAppSelector } from '../../app/store/hooks';
import { selectPageSize } from '../../features/settings/settingsSlice';
import { Spinner, ErrorMessage } from '../../shared/ui';

const ProductsPage: React.FC = () => {
  const { t } = useTranslation();
  const pageSize = useAppSelector(selectPageSize);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const skip = useMemo(() => (page - 1) * pageSize, [page, pageSize]);

  const { data, isLoading, isError } = useGetProductsQuery({
    limit: pageSize,
    skip,
    q: searchQuery,
  });

  const totalPages = useMemo(
    () => (data ? Math.ceil(data.total / pageSize) : 0),
    [data, pageSize]
  );

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">{t('products.title')}</h1>
        <ProductSearch onSearch={handleSearch} />
      </div>

      {isLoading && <Spinner />}
      {isError && <ErrorMessage message={t('products.loadError')} />}

      {!isLoading && !isError && data?.products.length === 0 && (
        <div className="empty-state">
          <p>{t('products.noProducts')}</p>
        </div>
      )}

      {!isLoading && !isError && data && data.products.length > 0 && (
        <>
          <div className="products-grid">
            {data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};

export default ProductsPage;
