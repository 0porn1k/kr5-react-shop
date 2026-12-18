import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import { Link, NavLink } from 'react-router-dom';
import { formatPrice, getCategoryTitle, resolveAssetUrl } from '../utils/productUtils';

function ProductCard({
  product,
  onAddToCart,
  isFavorite = false,
  onToggleFavorite
}) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {product.image && (
        <CardMedia
          component="img"
          height="180"
          image={resolveAssetUrl(product.image)}
          alt={product.title}
        />
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="h6"
          component={NavLink}
          to={`/catalog/${product.id}`}
          gutterBottom
          sx={{
            display: 'block',
            color: 'inherit',
            textDecoration: 'none',
            '&:hover': {
              color: 'primary.main',
              textDecoration: 'underline'
            }
          }}
        >
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {product.description}
        </Typography>
        <Typography variant="h6" component="p" sx={{ mb: 1 }}>
          {formatPrice(product.price)}
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          <Chip label={getCategoryTitle(product.category)} size="small" variant="outlined" />
          <Chip
            label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            color={product.isAvailable ? 'success' : 'default'}
            size="small"
          />
          <Chip
            label={`Рейтинг ${product.rating}`}
            color="secondary"
            size="small"
            variant="outlined"
          />
        </Stack>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center', width: '100%' }}>
          <Button
            component={Link}
            to={`/catalog/${product.id}`}
            size="small"
            variant="outlined"
          >
            Подробнее
          </Button>
          <Button
            size="small"
            variant="contained"
            disabled={!product.isAvailable}
            onClick={() => onAddToCart(product)}
          >
            {product.isAvailable ? 'Добавить' : 'Недоступно'}
          </Button>
          {onToggleFavorite && (
            <Tooltip title={isFavorite ? 'Убрать из избранного' : 'В избранное'}>
              <IconButton
                size="small"
                color={isFavorite ? 'secondary' : 'default'}
                aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                onClick={() => onToggleFavorite(product.id)}
              >
                {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
