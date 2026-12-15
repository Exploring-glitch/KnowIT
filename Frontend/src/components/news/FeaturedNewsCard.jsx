import { Box, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import NewsCategoryChip from './NewsCategoryChip';
import NewsSourceLink from './NewsSourceLink';
import { NEWS_IMAGE_SIZE } from '../../data/newsData';
import { headlineButtonSx } from './newsStyles';
import { newsArticlePath, navigate } from '../../router/hashRoute';

export default function FeaturedNewsCard({ article }) {
  const openArticle = () => navigate(newsArticlePath(article.slug));

  return (
    <Paper
      elevation={0}
      component="article"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1.05fr minmax(0, 1fr)' },
        overflow: 'hidden',
        borderRadius: { xs: '18px', sm: '24px', md: '28px' },
        border: '1px solid #f0e6f2',
        bgcolor: '#ffffff',
        boxShadow: '0 16px 40px rgba(180, 150, 200, 0.12)',
        width: '100%',
      }}
    >
      <Box sx={{ position: 'relative', minWidth: 0, bgcolor: '#fbfaff' }}>
        <Box
          component="img"
          src={article.image}
          alt={article.imageAlt}
          width={NEWS_IMAGE_SIZE.width}
          height={NEWS_IMAGE_SIZE.height}
          decoding="async"
          sx={{
            display: 'block',
            width: '100%',
            height: { xs: 220, sm: 300, md: '100%' },
            minHeight: { md: 360 },
            objectFit: 'cover',
          }}
        />
        <Chip
          label="Featured"
          sx={{
            position: 'absolute',
            top: 16,
            left: 16,
            bgcolor: '#ffffff',
            color: '#b84d72',
            border: '1px solid #ffc9d9',
            fontWeight: 800,
            boxShadow: '0 8px 18px rgba(180, 100, 130, 0.16)',
          }}
        />
      </Box>

      <Box
        sx={{
          p: { xs: 2.25, sm: 3, md: 3.5 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minWidth: 0,
        }}
      >
        <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap', mb: 1.5 }}>
          <NewsCategoryChip category={article.category} />
          <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', color: '#8a81a8' }}>
            <CalendarMonthOutlinedIcon sx={{ fontSize: 16 }} />
            <Typography variant="caption">{article.displayDate}</Typography>
          </Stack>
        </Stack>

        <Typography
          component="button"
          type="button"
          onClick={openArticle}
          sx={{ ...headlineButtonSx, fontSize: { xs: '1.35rem', sm: '1.6rem', md: '1.85rem' }, lineHeight: 1.25 }}
        >
          {article.headline}
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.75, fontSize: { xs: '0.95rem', md: '1rem' } }}>
          {article.summary}
        </Typography>

        <Box sx={{ mt: 1.75 }}>
          <NewsSourceLink article={article} />
        </Box>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.25}
          sx={{ mt: 2.5, alignItems: { sm: 'center' }, justifyContent: 'space-between' }}
        >
          <Button
            onClick={openArticle}
            variant="contained"
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{
              borderRadius: 999,
              px: 3,
              py: 1.05,
              boxShadow: 'none',
              background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
              '&:hover': { background: 'linear-gradient(90deg, #6b80dd, #ff8bb6)' },
            }}
          >
            Read Full Story
          </Button>
          <Typography variant="caption" sx={{ color: '#9a8fab' }}>
            {article.displayTime}
          </Typography>
        </Stack>
      </Box>
    </Paper>
  );
}
