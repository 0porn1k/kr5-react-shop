import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';
import { useShop } from '../context/ShopContext';
import { useProducts } from '../hooks/useProducts';

function FavoritesPage() {
  const { addToCart, favoriteIds, toggleFavorite } = useShop();
  const { products, isLoading, error, retry } = useProducts();

  if (isLoading) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Загрузка избранного...</Typography>
        </Box>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <Stack spacing={2} alignItems="flex-start">
          <Alert severity="error">Не удалось загрузить товары: {error}</Alert>
          <Button variant="contained" onClick={retry}>
            Попробовать снова
          </Button>
        </Stack>
      </main>
    );
  }

  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id)
  );

  return (
    <main className="app-main">
      <Box sx={{ display: 'grid', gap: 3 }}>
        <Box>
          <Typography variant="h4" component="h2" gutterBottom>
            Избранное
          </Typography>
          <Typography color="text.secondary">
            Сохранённых товаров: <strong>{favoriteIds.length}</strong>
          </Typography>
        </Box>

        {favoriteProducts.length === 0 ? (
          <Alert
            severity="info"
            action={
              <Button component={Link} to="/catalog" color="inherit" size="small">
                В каталог
              </Button>
            }
          >
            В избранном пока нет товаров. Добавляйте товары с помощью значка сердца.
          </Alert>
        ) : (
          <ProductList
            title="Избранные товары"
            products={favoriteProducts}
            onAddToCart={addToCart}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
          />
        )}
      </Box>
    </main>
  );
}

export default FavoritesPage;
