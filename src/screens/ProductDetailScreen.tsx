import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAdminStore } from '../stores/useAdminStore';
import { ProductDetailModal } from '../components/customer/ProductDetailModal';

export const ProductDetailScreen: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { products } = useAdminStore();

  const product = products.find(p => p.id === productId) || products[0];

  return (
    <ProductDetailModal
      product={product}
      onClose={() => navigate(-1)}
      onSelectProduct={(p) => navigate(`/product/${p.id}`)}
    />
  );
};
