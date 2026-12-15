import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import SmartToyRoundedIcon from '@mui/icons-material/SmartToyRounded';
import whatIsKnowitIllustration from '../../assets/about/what-is-knowit.svg';
import SectionHeading from './SectionHeading';
import { sectionPaperSx, softCardSx } from './aboutStyles';
import './aboutAnimations.css';

const layers = [
  {
    icon: <LanguageRoundedIcon />,
    title: 'Natural Language Processing',
    text: 'Language-aware handling helps KnowIT work with the words people actually use.',
    bgcolor: '#eef0ff',
    color: '#5f6bb0',
  },
  {
    icon: <PsychologyRoundedIcon />,
    title: 'Machine Learning',
    text: 'Models can learn patterns associated with misleading and credible content.',
    bgcolor: '#eaf8ff',
    color: '#4f7ea6',
  },
  {
    icon: <SmartToyRoundedIcon />,
    title: 'Artificial Intelligence',
    text: 'AI supports the analysis so readers can pause and review before sharing.',
    bgcolor: '#e8fbf3',
    color: '#4f8a76',
  },
];

export default function WhatIsKnowIT() {
  return (
    <Paper elevation={0} component="section" aria-labelledby="what-is-knowit-heading" sx={{ ...sectionPaperSx, mt: { xs: 3, md: 4 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 0.9fr) minmax(0, 1.1fr)' },
          gap: { xs: 2.5, md: 4.5 },
          alignItems: 'center',
        }}
      >
        <Box sx={{ position: 'relative', minWidth: 0 }}>
          <Box
            aria-hidden="true"
            className="about-pulse"
            sx={{
              position: 'absolute',
              inset: '10%',
              borderRadius: '50%',
              bgcolor: '#eef0ff',
              zIndex: 0,
            }}
          />
          <Box
            component="img"
            src={whatIsKnowitIllustration}
            alt="Text, links, images, video and audio flow into a KnowIT analysis screen that returns a verified result."
            width={600}
            height={440}
            decoding="async"
            className="about-float about-float--slow"
            sx={{ position: 'relative', zIndex: 1, display: 'block', width: '100%', maxWidth: 520, height: 'auto', mx: 'auto' }}
          />
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <SectionHeading
            id="what-is-knowit-heading"
            eyebrow="The idea behind the name"
            icon={<AutoAwesomeRoundedIcon />}
            title="What is KnowIT?"
            align="left"
            sx={{ mb: 2 }}
          />

          <Stack spacing={1.5}>
            <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
              <strong style={{ color: '#4a4268' }}>KnowIT (Know Its Truth)</strong> is a multilingual misinformation
              detection platform designed to help users identify potentially fake or misleading information circulating
              across digital platforms.
            </Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
              From news articles and website links to images, screenshots, videos and audio, KnowIT aims to make
              information verification more accessible and convenient.
            </Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
              By combining Natural Language Processing, Machine Learning and Artificial Intelligence, KnowIT helps users
              analyse information before believing or sharing it.
            </Typography>
          </Stack>

          <Box
            sx={{
              mt: 2.5,
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(3, minmax(0, 1fr))' },
              gap: 1.25,
            }}
          >
            {layers.map((layer) => (
              <Box
                key={layer.title}
                sx={{
                  ...softCardSx,
                  p: 1.5,
                  bgcolor: layer.bgcolor,
                  border: '1px solid #ffffff',
                }}
              >
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: '12px',
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: '#ffffff',
                    color: layer.color,
                  }}
                >
                  {layer.icon}
                </Box>
                <Typography sx={{ mt: 1, color: '#4a4268', fontWeight: 900, fontSize: '0.88rem', lineHeight: 1.3 }}>
                  {layer.title}
                </Typography>
                <Typography variant="caption" sx={{ display: 'block', mt: 0.5, color: '#7a7394', lineHeight: 1.55 }}>
                  {layer.text}
                </Typography>
              </Box>
            ))}
          </Box>

          <Chip
            label="The current build is a frontend demo; live model analysis is a planned next step."
            sx={{
              mt: 2,
              height: 'auto',
              bgcolor: '#fff7fb',
              color: '#b84d72',
              border: '1px dashed #f0cddd',
              fontWeight: 700,
              '& .MuiChip-label': { whiteSpace: 'normal', py: 0.6, lineHeight: 1.5 },
            }}
          />
        </Box>
      </Box>
    </Paper>
  );
}
