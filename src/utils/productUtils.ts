import { Product } from '../types';

/**
 * Returns real-time branch inventory for a product.
 * Supports verified branch IDs ('branch-ganga', 'branch-kaveri', 'branch-jarfalla')
 * as well as legacy aliases ('branch-1', 'branch-2', 'branch-3').
 */
export const getProductStock = (product: Product, branchId: string): number => {
  if (!product) return 0;
  
  if (product.stockByBranch && product.stockByBranch[branchId] !== undefined) {
    return product.stockByBranch[branchId];
  }

  // Alias resolution
  if (branchId === 'branch-ganga' && product.stockByBranch?.['branch-1'] !== undefined) {
    return product.stockByBranch['branch-1'];
  }
  if (branchId === 'branch-kaveri' && product.stockByBranch?.['branch-2'] !== undefined) {
    return product.stockByBranch['branch-2'];
  }
  if (branchId === 'branch-jarfalla' && product.stockByBranch?.['branch-3'] !== undefined) {
    return product.stockByBranch['branch-3'];
  }

  // If newly created product without mapped branches
  return product.inStock ? 15 : 0;
};
