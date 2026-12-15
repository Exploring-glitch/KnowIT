import { Box, Chip, Paper, Typography } from '@mui/material';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import multilingualIllustration from '../../assets/about/multilingual-bridge.svg';
import SectionHeading from './SectionHeading';
import { supportedLanguages } from '../../data/aboutContent';
import { sectionPaperSx, softCardSx } from './aboutStyles';
import './aboutAnimations.css';

export default function LanguagesSection() {
  return (
    <Paper elevation={0} component="section" aria-labelledby="languages-heading" sx={{ ...sectionPaperSx, mt: { xs: 3, md: 4 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 0.92fr) minmax(0, 1.08fr)' },
          gap: { xs: 2.5, md: 4 },
          alignItems: 'center',
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <SectionHeading
            id="languages-heading"
            eyebrow="Multilingual by design"
            icon={<TranslateRoundedIcon />}
            title="Breaking Language Barriers"
            description="Misinformation does not stay in one language, and neither should verification. KnowIT is designed to support:"
            align="left"
            sx={{ mb: 2 }}
          />
          <Box
            component="img"
            src={multilingualIllustration}
            alt="Speech bubbles in English, Hindi and Bengali connected through a shared verification hub."
            width={600}
            height={360}
            decoding="async"
            className="about-float about-float--slow"
            sx={{ display: 'block', width: '100%', maxWidth: 520, height: 'auto', mx: 'auto' }}
          />
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(3, minmax(0, 1fr))', md: 'minmax(0, 1fr)' },
              gap: 1.25,
            }}
          >
            {supportedLanguages.map((language) => (
              <Box
                key={language.id}
                className="about-lift"
                sx={{
                  ...softCardSx,
                  p: { xs: 1.6, sm: 1.8 },
                  bgcolor: language.bgcolor,
                  border: `1px solid ${language.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                }}
              >
                <Box
                  sx={{
                    minWidth: 72,
                    height: 52,
                    flexShrink: 0,
                    borderRadius: '16px',
                    display: 'grid',
                    placeItems: 'center',
                    px: 1,
                    bgcolor: '#ffffff',
                    color: language.color,
                    fontWeight: 900,
                    whiteSpace: 'nowrap',
                    fontSize:
                      language.id === 'bengali' ? '0.86rem' : language.id === 'hindi' ? '0.98rem' : '0.9rem',
                    boxShadow: '0 6px 14px rgba(150, 130, 180, 0.1)',
                  }}
                >
                  {language.greeting}
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography component="h3" sx={{ color: '#4a4268', fontWeight: 900, fontSize: '1rem' }}>
                    {language.name}
                  </Typography>
                  <Typography variant="caption" sx={{ display: 'block', color: language.color, fontWeight: 800 }}>
                    {language.script}
                  </Typography>
                  <Typography variant="caption" sx={{ display: 'block', mt: 0.4, color: '#7a7394', lineHeight: 1.55 }}>
                    {language.note}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>

          <Chip
            label="The interface is in English today. Multilingual content analysis is a core design goal."
            sx={{
              mt: 1.5,
              height: 'auto',
              bgcolor: '#ffffff',
              color: '#7a5a9a',
              border: '1px solid #e4d4f5',
              fontWeight: 700,
              '& .MuiChip-label': { whiteSpace: 'normal', py: 0.65, lineHeight: 1.5 },
            }}
          />
        </Box>
      </Box>
    </Paper>
  );
}
