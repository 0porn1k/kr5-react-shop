import { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import {
  calculateCartTotals,
  getPromoDiscountRate,
  normalizePromoCode
} from '../utils/cartUtils';
import { formatPrice, resolveAssetUrl } from '../utils/productUtils';

function CartPage() {
  const {
    cart,
    cartCount,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    showNotification
  } = useShop();

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  const discountRate = appliedPromo ? appliedPromo.rate : 0;
  const { subtotal, discount, total } = calculateCartTotals(cart, discountRate);

  function handleApplyPromo(event) {
    event.preventDefault();
    const code = normalizePromoCode(promoInput);

    if (!code) {
      setPromoError('Введите промокод.');
      setAppliedPromo(null);
      return;
    }

    const rate = getPromoDiscountRate(code);
    if (rate === 0) {
      setPromoError('Промокод не найден. Доступны SHOP10 и KR5.');
      setAppliedPromo(null);
      return;
    }

    setPromoError('');
    setPromoInput(code);
    setAppliedPromo({ code, rate });
    showNotification(
      `Промокод ${code} применён: скидка ${Math.round(rate * 100)}%.`
    );
  }

  function handleRemovePromo() {
    setAppliedPromo(null);
    setPromoInput('');
    setPromoError('');
  }

  function handleRemoveItem(item) {
    removeFromCart(item.productId);
    showNotification(`Товар «${item.title}» удалён из корзины.`, 'info');
  }

  function handleClearCart() {
    clearCart();
    handleRemovePromo();
    showNotification('Корзина очищена.', 'info');
  }

  if (cart.length === 0) {
    return (
      <main className="app-main">
        <Paper elevation={2} sx={{ p: 4, display: 'grid', gap: 2 }}>
          <Typography variant="h4" component="h2">
            Корзина
          </Typography>
          <Alert severity="info">
            Корзина пуста. Добавьте товары из каталога, чтобы оформить заявку.
          </Alert>
          <Box>
            <Button component={Link} to="/catalog" variant="contained">
              Перейти в каталог
            </Button>
          </Box>
        </Paper>
      </main>
    );
  }

  return (
    <main className="app-main">
      <Box sx={{ display: 'grid', gap: 3 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2
          }}
        >
          <Box>
            <Typography variant="h4" component="h2" gutterBottom>
              Корзина
            </Typography>
            <Typography color="text.secondary">
              Товаров в корзине: <strong>{cartCount}</strong>
            </Typography>
          </Box>
          <Button variant="outlined" color="error" onClick={handleClearCart}>
            Очистить корзину
          </Button>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 340px' },
            gap: 3,
            alignItems: 'start'
          }}
        >
          <Stack spacing={2}>
            {cart.map((item) => (
              <Card
                key={item.productId}
                variant="outlined"
                sx={{
                  display: 'grid',
                  gridTemplateColumns: item.image
                    ? { xs: '1fr', sm: '140px 1fr' }
                    : '1fr'
                }}
              >
                {item.image && (
                  <CardMedia
                    component="img"
                    image={resolveAssetUrl(item.image)}
                    alt={item.title}
                    sx={{
                      height: '100%',
                      minHeight: { xs: 160, sm: 130 },
                      objectFit: 'cover'
                    }}
                  />
                )}
                <CardContent sx={{ display: 'grid', gap: 1.5 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 2
                    }}
                  >
                    <Typography
                      variant="h6"
                      component={Link}
                      to={`/catalog/${item.productId}`}
                      sx={{
                        color: 'inherit',
                        textDecoration: 'none',
                        '&:hover': {
                          color: 'primary.main',
                          textDecoration: 'underline'
                        }
                      }}
                    >
                      {item.title}
                    </Typography>
                    <IconButton
                      color="error"
                      aria-label={`Удалить ${item.title}`}
                      onClick={() => handleRemoveItem(item)}
                    >
                      <DeleteOutlineIcon />
                    </IconButton>
                  </Box>
                  <Typography color="text.secondary">
                    Цена за единицу: {formatPrice(item.price)}
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 2
                    }}
                  >
                    <Stack direction="row" spacing={1} alignItems="center">
                      <IconButton
                        size="small"
                        aria-label="Уменьшить количество"
                        disabled={item.quantity <= 1}
                        onClick={() => decreaseQuantity(item.productId)}
                      >
                        <RemoveIcon />
                      </IconButton>
                      <Chip label={`Количество: ${item.quantity}`} variant="outlined" />
                      <IconButton
                        size="small"
                        aria-label="Увеличить количество"
                        onClick={() => increaseQuantity(item.productId)}
                      >
                        <AddIcon />
                      </IconButton>
                    </Stack>
                    <Typography sx={{ fontWeight: 700 }}>
                      {formatPrice(item.price * item.quantity)}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Stack>

          <Paper elevation={2} sx={{ p: 3, display: 'grid', gap: 2 }}>
            <Typography variant="h5" component="h2">
              Итого
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
              <Typography>Товары ({cartCount})</Typography>
              <Typography>{formatPrice(subtotal)}</Typography>
            </Box>

            <Box component="form" onSubmit={handleApplyPromo}>
              <Stack direction="row" spacing={1} alignItems="flex-start">
                <TextField
                  size="small"
                  label="Промокод"
                  value={promoInput}
                  onChange={(event) => {
                    setPromoInput(event.target.value);
                    setPromoError('');
                  }}
                  error={Boolean(promoError)}
                  helperText={promoError || ' '}
                  fullWidth
                />
                <Button type="submit" variant="outlined" sx={{ mt: 0.25 }}>
                  Применить
                </Button>
              </Stack>
            </Box>

            {appliedPromo && (
              <Alert
                severity="success"
                action={
                  <Button color="inherit" size="small" onClick={handleRemovePromo}>
                    Убрать
                  </Button>
                }
              >
                Применён {appliedPromo.code}: скидка{' '}
                {Math.round(appliedPromo.rate * 100)}%
              </Alert>
            )}

            <Divider />

            {discount > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                <Typography>Скидка</Typography>
                <Typography color="success.main">−{formatPrice(discount)}</Typography>
              </Box>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
              <Typography variant="h6">К оплате</Typography>
              <Typography variant="h6">{formatPrice(total)}</Typography>
            </Box>

            <Typography variant="caption" color="text.secondary">
              Доступные промокоды: SHOP10 — 10%, KR5 — 15%.
            </Typography>

            <Button component={Link} to="/order" variant="contained" fullWidth>
              Перейти к заявке
            </Button>
          </Paper>
        </Box>
      </Box>
    </main>
  );
}

export default CartPage;
