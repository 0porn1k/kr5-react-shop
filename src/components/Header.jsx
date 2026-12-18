import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Badge,
  Box,
  Button,
  IconButton,
  Stack,
  Toolbar,
  Tooltip,
  Typography
} from '@mui/material';
import { NavLink, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

const navButtonSx = {
  color: 'inherit',
  '&.active': {
    backgroundColor: 'rgba(255, 255, 255, 0.18)'
  }
};

function Header() {
  const { cartCount, favoriteIds, themeMode, toggleTheme } = useShop();
  const { pathname } = useLocation();

  function isActivePath(to, end = false) {
    if (end) {
      return pathname === to;
    }
    return pathname === to || pathname.startsWith(`${to}/`);
  }

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', py: 1 }}>
        <Box sx={{ flexGrow: 1, minWidth: 190 }}>
          <Typography variant="h6" component="h1">
            React Shop
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Учебный интернет-магазин на React
          </Typography>
        </Box>
        <Stack
          direction="row"
          spacing={0.5}
          useFlexGap
          flexWrap="wrap"
          alignItems="center"
        >
          <Button
            component={NavLink}
            to="/"
            end
            variant={isActivePath('/', true) ? 'contained' : 'text'}
            sx={navButtonSx}
          >
            Главная
          </Button>
          <Button
            component={NavLink}
            to="/catalog"
            variant={isActivePath('/catalog') ? 'contained' : 'text'}
            sx={navButtonSx}
          >
            Каталог
          </Button>
          <Button
            component={NavLink}
            to="/favorites"
            variant={isActivePath('/favorites') ? 'contained' : 'text'}
            sx={navButtonSx}
            startIcon={
              <Badge badgeContent={favoriteIds.length} color="secondary" max={99}>
                <FavoriteIcon />
              </Badge>
            }
          >
            Избранное
          </Button>
          <Button
            component={NavLink}
            to="/order"
            variant={isActivePath('/order') ? 'contained' : 'text'}
            sx={navButtonSx}
          >
            Заявка
          </Button>
          <Button
            component={NavLink}
            to="/cart"
            variant={isActivePath('/cart') ? 'contained' : 'text'}
            sx={navButtonSx}
            startIcon={
              <Badge badgeContent={cartCount} color="secondary" max={99}>
                <ShoppingCartIcon />
              </Badge>
            }
          >
            Корзина
          </Button>
          <Tooltip title={themeMode === 'dark' ? 'Светлая тема' : 'Тёмная тема'}>
            <IconButton
              color="inherit"
              onClick={toggleTheme}
              aria-label="Переключить тему"
            >
              {themeMode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
