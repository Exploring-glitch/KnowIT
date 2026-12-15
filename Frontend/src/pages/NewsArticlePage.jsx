import { Box, Button, Container, Divider, Paper, Stack, Typography } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import SiteFooter from '../components/site/SiteFooter';
import SiteNavbar from '../components/site/SiteNavbar';
import NewsCategoryChip from '../components/news/NewsCategoryChip';
import NewsSourceLink from '../components/news/NewsSourceLink';
import StayUpdatedSection from '../components/news/StayUpdatedSection';
import { getNewsArticleBySlug, NEWS_IMAGE_SIZE } from '../data/newsData';
import { navigate, ROUTES } from '../router/hashRoute';

export default function NewsArticlePage({ slug }) {
  const article = getNewsArticleBySlug(slug);

  const goNews = () => navigate(ROUTES.news);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflowX: 'hidden' }}>
      <SiteNavbar
        activePage="news"
        onHome={() => navigate(ROUTES.home)}
        onNews={goNews}
        onHistory={() => navigate(ROUTES.history)}
      />

      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 8% 6%, rgba(231, 235, 255, 0.9) 0%, rgba(231, 235, 255, 0) 38%), radial-gradient(circle at 92% 10%, rgba(255, 231, 241, 0.85) 0%, rgba(255, 231, 241, 0) 36%), radial-gradient(circle at 50% 100%, rgba(232, 251, 243, 0.65) 0%, rgba(232, 251, 243, 0) 42%)',
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', py: { xs: 3, sm: 4, md: 5 } }}>
        <Button
          onClick={goNews}
          startIcon={<ArrowBackRoundedIcon />}
          sx={{
            mb: 2,
            borderRadius: 999,
            px: 2,
            color: '#6f7fe0',
            fontWeight: 800,
            '&:hover': { bgcolor: '#eef0ff' },
          }}
        >
          Back to News
        </Button>

        {!article ? (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 5 },
              textAlign: 'center',
              borderRadius: { xs: '18px', sm: '24px' },
              border: '1px solid #f0e6f2',
              bgcolor: '#ffffff',
              boxShadow: '0 16px 40px rgba(180, 150, 200, 0.1)',
            }}
          >
            <Typography variant="h4" sx={{ color: '#5f5a86', fontWeight: 900, fontSize: { xs: '1.6rem', sm: '2rem' } }}>
              This story could not be found.
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 460, mx: 'auto', lineHeight: 1.7 }}>
              The article may have moved. Head back to the News page to browse every curated story.
            </Typography>
            <Button
              onClick={goNews}
              variant="contained"
              startIcon={<ArrowBackRoundedIcon />}
              sx={{
                mt: 2.5,
                borderRadius: 999,
                px: 3,
                boxShadow: 'none',
                background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
                '&:hover': { background: 'linear-gradient(90deg, #6b80dd, #ff8bb6)' },
              }}
            >
              Back to News
            </Button>
          </Paper>
        ) : (
          <Paper
            component="article"
            elevation={0}
            sx={{
              overflow: 'hidden',
              borderRadius: { xs: '18px', sm: '24px', md: '28px' },
              border: '1px solid #f0e6f2',
              bgcolor: '#ffffff',
              boxShadow: '0 16px 40px rgba(180, 150, 200, 0.12)',
            }}
          >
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
                height: 'auto',
                aspectRatio: { xs: '16 / 10', sm: '16 / 8' },
                maxHeight: 420,
                objectFit: 'cover',
                bgcolor: '#fbfaff',
              }}
            />

            <Box sx={{ p: { xs: 2.25, sm: 3.5, md: 4.5 } }}>
              <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap', mb: 1.75 }}>
                <NewsCategoryChip category={article.category} />
                <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', color: '#8a81a8' }}>
                  <CalendarMonthOutlinedIcon sx={{ fontSize: 17 }} />
                  <Typography variant="caption">
                    Published {article.displayDate} · {article.displayTime}
                  </Typography>
                </Stack>
              </Stack>

              <Typography
                component="h1"
                variant="h3"
                sx={{
                  color: '#4a4268',
                  fontWeight: 900,
                  fontSize: { xs: '1.65rem', sm: '2.1rem', md: '2.5rem' },
                  lineHeight: 1.22,
                  letterSpacing: '-0.01em',
                }}
              >
                {article.headline}
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={{ xs: 0.5, sm: 2 }}
                sx={{ mt: 1.5, alignItems: { sm: 'center' }, flexWrap: 'wrap' }}
              >
                <NewsSourceLink article={article} prefix="Source" />
                <Typography variant="caption" sx={{ color: '#9a8fab' }}>
                  Original report published {article.displayDate}
                </Typography>
              </Stack>

              <Divider sx={{ my: { xs: 2.5, md: 3 }, borderColor: '#f0e6f2' }} />

              <Typography variant="h6" sx={{ color: '#5f5a86', fontWeight: 900, mb: 1 }}>
                The story in brief
              </Typography>
              <Stack spacing={1.5}>
                {article.detail.map((paragraph) => (
                  <Typography
                    key={paragraph}
                    color="text.secondary"
                    sx={{ lineHeight: 1.85, fontSize: { xs: '1rem', md: '1.05rem' } }}
                  >
                    {paragraph}
                  </Typography>
                ))}
              </Stack>

              <Paper
                elevation={0}
                sx={{
                  mt: 3,
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: '18px',
                  bgcolor: '#fbfaff',
                  border: '1px solid #ece8f7',
                }}
              >
                <Typography variant="h6" sx={{ color: '#5f5a86', fontWeight: 900, mb: 1.25 }}>
                  Key takeaways
                </Typography>
                <Stack spacing={1.1}>
                  {article.keyTakeaways.map((takeaway) => (
                    <Stack key={takeaway} direction="row" spacing={1.1} sx={{ alignItems: 'flex-start' }}>
                      <CheckCircleRoundedIcon sx={{ color: '#7fd6b5', fontSize: 21, mt: 0.15, flexShrink: 0 }} />
                      <Typography variant="body2" sx={{ color: '#5f5a86', lineHeight: 1.65 }}>
                        {takeaway}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>

              <Paper
                elevation={0}
                sx={{
                  mt: 2,
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: '18px',
                  bgcolor: '#fff7e2',
                  border: '1px solid #ffe4b5',
                }}
              >
                <Stack direction="row" spacing={1.1} sx={{ alignItems: 'flex-start' }}>
                  <LightbulbOutlinedIcon sx={{ color: '#a8894f', mt: 0.1, flexShrink: 0 }} />
                  <Box>
                    <Typography sx={{ color: '#8a6f3f', fontWeight: 900 }}>Why it matters</Typography>
                    <Typography variant="body2" sx={{ mt: 0.5, color: '#7a6a4f', lineHeight: 1.7 }}>
                      {article.whyItMatters}
                    </Typography>
                  </Box>
                </Stack>
              </Paper>

              <Paper
                elevation={0}
                sx={{
                  mt: 2,
                  p: { xs: 2, sm: 2.5 },
                  borderRadius: '18px',
                  bgcolor: '#eaf8ff',
                  border: '1px solid #cbe9f8',
                }}
              >
                <Typography sx={{ color: '#4f7ea6', fontWeight: 900 }}>Read the original report</Typography>
                <Typography variant="body2" sx={{ mt: 0.5, color: '#5f7a92', lineHeight: 1.7 }}>
                  This page carries a KnowIT summary written in our own words. The full story, original images and
                  any later updates live on The Times of India.
                </Typography>
                <Button
                  component="a"
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="contained"
                  endIcon={<OpenInNewRoundedIcon />}
                  sx={{
                    mt: 1.75,
                    borderRadius: 999,
                    px: 2.5,
                    boxShadow: 'none',
                    background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
                    '&:hover': { background: 'linear-gradient(90deg, #6b80dd, #ff8bb6)' },
                  }}
                >
                  Read on The Times of India
                </Button>
              </Paper>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.25}
                sx={{ mt: 3, alignItems: { sm: 'center' }, justifyContent: 'space-between' }}
              >
                <Button
                  onClick={goNews}
                  startIcon={<ArrowBackRoundedIcon />}
                  variant="outlined"
                  sx={{
                    borderRadius: 999,
                    px: 2.5,
                    borderColor: '#ecd9ea',
                    color: '#6f6a8f',
                    '&:hover': { borderColor: '#d8c8e8', bgcolor: '#fbfaff' },
                  }}
                >
                  Back to News
                </Button>
                <Typography variant="caption" sx={{ color: '#9a8fab' }}>
                  Source: {article.source}
                </Typography>
              </Stack>
            </Box>
          </Paper>
        )}

        <StayUpdatedSection />
      </Container>

      <SiteFooter />
    </Box>
  );
}
