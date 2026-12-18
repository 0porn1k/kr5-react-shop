import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';

const features = [
  'Каталог из 10 товаров',
  'Поиск, фильтрация и сортировка',
  'Пагинация и загрузка через API-слой',
  'Корзина с расчётом суммы и промокодами',
  'Избранное и тёмная тема',
  'Форма заявки с валидацией и черновиком'
];

function HomePage() {
  return (
    <main className="app-main">
      <Paper elevation={2} sx={{ p: { xs: 3, sm: 4 } }}>
        <Box sx={{ display: 'grid', gap: 2.5 }}>
          <Typography variant="h4" component="h2">
            Учебный интернет-магазин на React
          </Typography>
          <Typography color="text.secondary">
            SPA-версия интернет-магазина кухонной техники, товаров для дома и электроники.
            Проект продолжает HTML/CSS- и JavaScript-версии и подготовлен к подключению backend API.
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            {features.map((feature) => (
              <Chip key={feature} label={feature} variant="outlined" size="small" />
            ))}
          </Stack>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={Link} to="/catalog" variant="contained">
              Перейти в каталог
            </Button>
            <Button component={Link} to="/favorites" variant="outlined" color="secondary">
              Избранное
            </Button>
            <Button component={Link} to="/cart" variant="outlined">
              Корзина
            </Button>
            <Button component={Link} to="/order" variant="text">
              Оставить заявку
            </Button>
          </Stack>
        </Box>
      </Paper>
    </main>
  );
}

export default HomePage;
