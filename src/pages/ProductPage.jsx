import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Stack,
  Typography
} from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { useShop } from '../context/ShopContext';
import { formatPrice, getCategoryTitle, resolveAssetUrl } from '../utils/productUtils';

function ProductPage() {
  const { productId } = useParams();
  const { addToCart, favoriteIds, toggleFavorite } = useShop();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError('');
        const loadedProduct = await getProductById(productId, {
          signal: controller.signal
        });
        if (isActive) {
          setProduct(loadedProduct);
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        if (isActive) {
          setError(err.message || 'Не удалось загрузить товар.');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [productId, reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  if (isLoading) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Загрузка товара...</Typography>
        </Box>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <Stack spacing={2} alignItems="flex-start">
          <Alert severity="error">Не удалось загрузить товар: {error}</Alert>
          <Button variant="contained" onClick={handleRetry}>
            Попробовать снова
          </Button>
        </Stack>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="app-main">
        <Stack spacing={2} alignItems="flex-start">
          <Typography variant="h5" component="h2">
            Товар не найден
          </Typography>
          <Typography color="text.secondary">
            Проверьте адрес страницы или вернитесь в каталог.
          </Typography>
          <Button component={Link} to="/catalog" variant="contained">
            Вернуться в каталог
          </Button>
        </Stack>
      </main>
    );
  }

  const isFavorite = favoriteIds.includes(product.id);

  return (
    <main className="app-main">
      <Stack spacing={2}>
        <Button component={Link} to="/catalog" variant="text" sx={{ alignSelf: 'flex-start' }}>
          ← Назад в каталог
        </Button>
        <Card
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '360px 1fr' }
          }}
        >
          {product.image && (
            <CardMedia
              component="img"
              image={resolveAssetUrl(product.image)}
              alt={product.title}
              sx={{ height: { xs: 240, md: '100%' }, objectFit: 'cover' }}
            />
          )}
          <CardContent>
            <Typography variant="h4" component="h2" gutterBottom>
              {product.title}
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              {product.description}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2 }}>
              <Chip label={getCategoryTitle(product.category)} variant="outlined" />
              <Chip
                label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
                color={product.isAvailable ? 'success' : 'default'}
              />
              <Chip
                label={`Рейтинг ${product.rating}`}
                color="secondary"
                variant="outlined"
              />
            </Stack>
            <Typography variant="h5" component="p" sx={{ mb: 2 }}>
              {formatPrice(product.price)}
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} useFlexGap flexWrap="wrap">
              <Button
                variant="contained"
                disabled={!product.isAvailable}
                onClick={() => addToCart(product)}
              >
                {product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии'}
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                startIcon={isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                onClick={() => toggleFavorite(product.id)}
              >
                {isFavorite ? 'Убрать из избранного' : 'В избранное'}
              </Button>
              <Button component={Link} to="/order" variant="text">
                Оставить заявку
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </main>
  );
}

export default ProductPage;
