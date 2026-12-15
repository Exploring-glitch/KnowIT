import { Box, Button, Divider, Paper, Stack, Typography } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import NewsCategoryChip from './NewsCategoryChip';
import NewsSourceLink from './NewsSourceLink';
import { NEWS_IMAGE_SIZE } from '../../data/newsData';
import { headlineButtonSx } from './newsStyles';
import { newsArticlePath, navigate } from '../../router/hashRoute';

export default function NewsCard({ article }) {
  const openArticle = () => navigate(newsArticlePath(article.slug));

  return (
    <Paper
      elevation={0}
      component="article"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
        borderRadius: { xs: '16px', sm: '22px' },
        border: '1px solid #f0e6f2',
        bgcolor: '#ffffff',
        boxShadow: '0 10px 28px rgba(180, 150, 200, 0.1)',
        transition: 'transform 160ms ease, box-shadow 160ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 18px 36px rgba(160, 130, 190, 0.18)',
        },
      }}
    >
      <Box
        component="img"
        src={article.image}
        alt={article.imageAlt}
        width={NEWS_IMAGE_SIZE.width}
        height={NEWS_IMAGE_SIZE.height}
        loading="lazy"
        decoding="async"
        sx={{
          display: 'block',
          width: '100%',
          height: 'auto',
          aspectRatio: '16 / 9',
          objectFit: 'cover',
          bgcolor: '#fbfaff',
        }}
      />

      <Box sx={{ p: { xs: 2, sm: 2.25 }, display: 'flex', flexDirection: 'column', flexGrow: 1, minWidth: 0 }}>
        <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap', mb: 1.25 }}>
          <NewsCategoryChip category={article.category} />
          <Stack direction="row" spacing={0.4} sx={{ alignItems: 'center', color: '#9a8fab' }}>
            <CalendarMonthOutlinedIcon sx={{ fontSize: 15 }} />
            <Typography variant="caption">{article.displayDate}</Typography>
          </Stack>
        </Stack>

        <Typography
          component="button"
          type="button"
          onClick={openArticle}
          sx={{
            ...headlineButtonSx,
            fontSize: '1.05rem',
            lineHeight: 1.4,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {article.headline}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 1,
            lineHeight: 1.65,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {article.summary}
        </Typography>

        <Box sx={{ mt: 1.25 }}>
          <NewsSourceLink article={article} />
        </Box>

        <Box sx={{ flexGrow: 1 }} />
        <Divider sx={{ my: 1.75, borderColor: '#f3ebf5' }} />

        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="caption" sx={{ color: '#9a8fab' }}>
            {article.displayTime}
          </Typography>
          <Button
            onClick={openArticle}
            size="small"
            endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />}
            sx={{
              borderRadius: 999,
              px: 1.6,
              color: '#6f7fe0',
              fontWeight: 800,
              '&:hover': { bgcolor: '#eef0ff' },
            }}
          >
            Read More
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}
