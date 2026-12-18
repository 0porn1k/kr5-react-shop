import { Alert, Box, Typography } from '@mui/material';
import ProductCard from './ProductCard';

function ProductList({
  products,
  onAddToCart,
  favoriteIds = [],
  onToggleFavorite,
  title = 'Каталог товаров',
  emptyMessage = 'По выбранным условиям товары не найдены.'
}) {
  if (products.length === 0) {
    return <Alert severity="info">{emptyMessage}</Alert>;
  }

  return (
    <Box component="section" aria-labelledby="products-title">
      <Typography id="products-title" variant="h5" component="h2" gutterBottom>
        {title}
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 3
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            isFavorite={favoriteIds.includes(product.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </Box>
    </Box>
  );
}

export default ProductList;
