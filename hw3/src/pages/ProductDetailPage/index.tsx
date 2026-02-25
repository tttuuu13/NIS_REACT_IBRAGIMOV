import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetProductByIdQuery } from '../../entities/product';
import { Badge, Button, Spinner, ErrorMessage } from '../../shared/ui';

const ProductDetailPage: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const productId = Number(id);

  const { data: product, isLoading, isError } = useGetProductByIdQuery(productId, {
    skip: !productId || isNaN(productId),
  });

  if (isLoading) return <Spinner />;
  if (isError || !product) return <ErrorMessage message={t('products.loadError')} />;

  return (
    <div className="page">
      <Button variant="ghost" onClick={() => navigate(-1)} className="back-btn">
        ← {t('products.backToList')}
      </Button>

      <div className="product-detail">
        <div className="product-detail__gallery">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="product-detail__image"
          />
          <div className="product-detail__thumbs">
            {product.images.slice(0, 4).map((img, idx) => (
              <img key={idx} src={img} alt={`${product.title} ${idx + 1}`} className="product-detail__thumb" />
            ))}
          </div>
        </div>

        <div className="product-detail__info">
          <h1 className="product-detail__title">{product.title}</h1>
          <Badge variant="default">{product.category}</Badge>

          <div className="product-detail__pricing">
            <span className="product-detail__price">${product.price.toFixed(2)}</span>
            {product.discountPercentage > 0 && (
              <Badge variant="success">-{product.discountPercentage.toFixed(0)}%</Badge>
            )}
          </div>

          <div className="product-detail__meta">
            <div className="product-detail__meta-item">
              <span className="label">{t('products.rating')}:</span>
              <span>⭐ {product.rating.toFixed(1)}</span>
            </div>
            <div className="product-detail__meta-item">
              <span className="label">{t('products.stock')}:</span>
              <span>{product.stock}</span>
            </div>
            <div className="product-detail__meta-item">
              <span className="label">{t('products.brand')}:</span>
              <span>{product.brand}</span>
            </div>
          </div>

          <div className="product-detail__description">
            <h3>{t('products.description')}</h3>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
