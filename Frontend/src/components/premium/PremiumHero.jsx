import { Box, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LockOpenRoundedIcon from '@mui/icons-material/LockOpenRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import premiumIllustration from '../../assets/premium/premium-crown.svg';
import { premiumPrimaryCtaSx, premiumSoftCardSx } from './premiumStyles';
import './premiumAnimations.css';

const heroFacts = [
  { value: 'Free', label: 'plan available', note: 'Core tools in this demo' },
  { value: 'Premium', label: 'preview only', note: 'Pricing to be announced' },
  { value: 'No', label: 'payments enabled', note: 'Nothing is charged' },
];

export default function PremiumHero({ onExplorePlans }) {
  return (
    <Paper
      elevation={0}
      component="section"
      aria-labelledby="premium-hero-heading"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        p: { xs: 2.5, sm: 3.5, md: 5 },
        borderRadius: { xs: '20px', sm: '26px', md: '32px' },
        border: '1px solid #f0e6f2',
        background: 'linear-gradient(135deg, #ffffff 0%, #fffafc 46%, #ffeef6 100%)',
        boxShadow: '0 20px 50px rgba(180, 150, 200, 0.12)',
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: -80,
          right: -60,
          width: 250,
          height: 250,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 231, 241, 0.95) 0%, rgba(255, 231, 241, 0) 70%)',
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          bottom: -90,
          left: -70,
          width: 260,
          height: 260,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232, 251, 243, 0.9) 0%, rgba(232, 251, 243, 0) 70%)',
        }}
      />

      <Box
        sx={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.04fr) minmax(0, 0.96fr)' },
          gap: { xs: 3, md: 4 },
          alignItems: 'center',
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Chip
            icon={<WorkspacePremiumRoundedIcon />}
            label="KnowIT Premium"
            sx={{ mb: 2, bgcolor: '#eef0ff', color: '#5f6bb0', fontWeight: 800 }}
          />
          <Typography
            id="premium-hero-heading"
            component="h1"
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', sm: '2.65rem', md: '3.35rem' },
              lineHeight: 1.08,
              color: '#6f7fe0',
              textShadow: '2px 2px 0 #ffe1ec',
              maxWidth: 620,
            }}
          >
            Unlock More with KnowIT Premium
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ mt: 2, maxWidth: 580, fontSize: { xs: '1rem', md: '1.08rem' }, lineHeight: 1.8 }}
          >
            Go beyond basic verification with more powerful tools, deeper insights and a smarter way to stay informed.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3, alignItems: { sm: 'center' } }}>
            <Button
              onClick={onExplorePlans}
              variant="contained"
              size="large"
              endIcon={<ArrowDownwardRoundedIcon />}
              sx={{ ...premiumPrimaryCtaSx, width: { xs: '100%', sm: 'auto' }, flexShrink: 0, whiteSpace: 'nowrap' }}
            >
              Explore Premium Plans
            </Button>
            <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', color: '#7a7394' }}>
              <InfoOutlinedIcon sx={{ fontSize: 19, color: '#6f7fe0' }} />
              <Typography variant="body2">Preview only. Subscriptions are not live yet.</Typography>
            </Stack>
          </Stack>

          <Box
            sx={{
              mt: { xs: 3, md: 3.5 },
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(3, minmax(0, 1fr))' },
              gap: 1.25,
              maxWidth: 590,
            }}
          >
            {heroFacts.map((fact) => (
              <Box
                key={fact.label}
                sx={{
                  ...premiumSoftCardSx,
                  p: 1.4,
                  bgcolor: 'rgba(255, 255, 255, 0.82)',
                  border: '1px solid #f1e8f5',
                }}
              >
                <Typography sx={{ color: '#6f7fe0', fontWeight: 900, fontSize: '1.15rem', lineHeight: 1 }}>
                  {fact.value}
                </Typography>
                <Typography sx={{ color: '#5f5a86', fontWeight: 800, fontSize: '0.8rem', mt: 0.5 }}>
                  {fact.label}
                </Typography>
                <Typography variant="caption" sx={{ color: '#8a81a8', display: 'block', mt: 0.25, lineHeight: 1.4 }}>
                  {fact.note}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ position: 'relative', minWidth: 0 }}>
          <Box
            aria-hidden="true"
            className="premium-pulse"
            sx={{
              position: 'absolute',
              inset: '14%',
              borderRadius: '50%',
              bgcolor: '#ffe7f1',
              filter: 'blur(2px)',
              zIndex: 0,
            }}
          />
          <Box
            component="img"
            src={premiumIllustration}
            alt="A premium KnowIT card with a crown, a verified shield and floating checkmarks in the KnowIT pastel colours."
            width={640}
            height={520}
            decoding="async"
            className="premium-float"
            sx={{
              position: 'relative',
              zIndex: 1,
              display: 'block',
              width: '100%',
              maxWidth: 540,
              height: 'auto',
              mx: 'auto',
            }}
          />
          <Chip
            icon={<LockOpenRoundedIcon />}
            label="More value is on the way"
            sx={{
              position: { xs: 'static', sm: 'absolute' },
              bottom: { sm: 2 },
              left: { sm: '50%' },
              transform: { sm: 'translateX(-50%)' },
              mt: { xs: 1.5, sm: 0 },
              mx: { xs: 'auto', sm: 0 },
              display: 'flex',
              width: 'fit-content',
              bgcolor: '#ffffff',
              color: '#6f7fe0',
              border: '1px solid #dce1fb',
              fontWeight: 800,
              boxShadow: '0 10px 22px rgba(150, 130, 180, 0.14)',
            }}
          />
        </Box>
      </Box>
    </Paper>
  );
}
