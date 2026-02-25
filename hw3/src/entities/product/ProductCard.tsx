import React, { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Card, Badge } from '../../shared/ui';
import type { Product } from '../../shared/types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <Card onClick={handleClick} className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-card__image"
        loading="lazy"
      />
      <div className="product-card__body">
        <h3 className="product-card__title">{product.title}</h3>
        <Badge variant="default">{product.category}</Badge>
        <div className="product-card__meta">
          <span className="product-card__price">${product.price.toFixed(2)}</span>
          <span className="product-card__rating">⭐ {product.rating.toFixed(1)}</span>
        </div>
        {product.discountPercentage > 0 && (
          <span className="product-card__discount">
            -{product.discountPercentage.toFixed(0)}% {t('products.discount')}
          </span>
        )}
      </div>
    </Card>
  );
};

export default memo(ProductCard);
