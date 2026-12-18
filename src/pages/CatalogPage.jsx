import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Pagination,
  Stack,
  Typography
} from '@mui/material';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { useShop } from '../context/ShopContext';
import { useProducts } from '../hooks/useProducts';
import { getPreparedProducts } from '../utils/productUtils';

const ITEMS_PER_PAGE = 6;

function CatalogPage() {
  const { addToCart, cartCount, favoriteIds, toggleFavorite } = useShop();
  const { products, isLoading, error, retry } = useProducts();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, sortType]);

  if (isLoading) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Загрузка товаров...</Typography>
        </Box>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', gap: 2 }}>
          <Alert severity="error">
            Не удалось загрузить каталог: {error}
          </Alert>
          <Button variant="contained" type="button" onClick={retry} sx={{ justifySelf: 'flex-start' }}>
            Попробовать снова
          </Button>
        </Box>
      </main>
    );
  }

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = visibleProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <main className="app-main">
      <Box sx={{ display: 'grid', gap: 3 }}>
        <Box>
          <Typography variant="h4" component="h2" gutterBottom>
            Каталог товаров
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 0.5, sm: 3 }}>
            <Typography color="text.secondary">
              Найдено товаров: <strong>{visibleProducts.length}</strong>
            </Typography>
            <Typography color="text.secondary">
              Товаров в корзине: <strong>{cartCount}</strong>
            </Typography>
          </Stack>
        </Box>

        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortType={sortType}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSortType}
        />

        <ProductList
          products={paginatedProducts}
          onAddToCart={addToCart}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />

        {totalPages > 1 && (
          <Stack spacing={1} alignItems="center" sx={{ pt: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Страница {safePage} из {totalPages}
            </Typography>
            <Pagination
              color="primary"
              count={totalPages}
              page={safePage}
              onChange={(event, value) => setCurrentPage(value)}
            />
          </Stack>
        )}
      </Box>
    </main>
  );
}

export default CatalogPage;
