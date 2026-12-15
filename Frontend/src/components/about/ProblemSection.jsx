import { Box, Paper, Typography } from '@mui/material';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import ManageSearchRoundedIcon from '@mui/icons-material/ManageSearchRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import ShareRoundedIcon from '@mui/icons-material/ShareRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import SectionHeading from './SectionHeading';
import { aboutProblems } from '../../data/aboutContent';
import { sectionPaperSx, softCardSx } from './aboutStyles';
import './aboutAnimations.css';

const icons = {
  share: <ShareRoundedIcon />,
  campaign: <CampaignRoundedIcon />,
  search: <ManageSearchRoundedIcon />,
  translate: <TranslateRoundedIcon />,
  psychology: <PsychologyRoundedIcon />,
};

export default function ProblemSection() {
  return (
    <Paper elevation={0} component="section" aria-labelledby="problem-heading" sx={{ ...sectionPaperSx, mt: { xs: 3, md: 4 } }}>
      <SectionHeading
        id="problem-heading"
        eyebrow="The challenge"
        icon={<WarningAmberRoundedIcon />}
        title="Why Does Fact Checking Matter?"
        description="Misinformation is rarely a single bad post. It grows from speed, emotion and missing context — and it becomes harder to challenge once it feels familiar."
      />

      <Box
        sx={{
          mt: { xs: 2.5, md: 3.5 },
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' },
          gap: { xs: 1.5, md: 2 },
        }}
      >
        {aboutProblems.map((problem, index) => (
          <Box
            key={problem.id}
            className={`about-lift${index === 0 ? ' about-pop' : ''}`}
            sx={{
              ...softCardSx,
              p: { xs: 1.85, sm: 2.1 },
              bgcolor: problem.bgcolor,
              border: '1px solid #ffffff',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: '15px',
                display: 'grid',
                placeItems: 'center',
                bgcolor: '#ffffff',
                color: problem.color,
                boxShadow: '0 6px 14px rgba(150, 130, 180, 0.1)',
              }}
            >
              {icons[problem.icon]}
            </Box>
            <Typography component="h3" sx={{ mt: 1.4, color: '#4a4268', fontWeight: 900, fontSize: '1rem', lineHeight: 1.35 }}>
              {problem.title}
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.65, color: '#6f688c', lineHeight: 1.7 }}>
              {problem.text}
            </Typography>
          </Box>
        ))}

        <Box
          className="about-lift"
          sx={{
            ...softCardSx,
            p: { xs: 1.85, sm: 2.1 },
            background: 'linear-gradient(135deg, #ffffff 0%, #fff7fb 100%)',
            border: '1px dashed #f0cddd',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <Typography sx={{ color: '#c06a8c', fontWeight: 900, fontSize: '0.82rem', letterSpacing: '0.06em' }}>
            THE COMMON THREAD
          </Typography>
          <Typography sx={{ mt: 0.75, color: '#5f5a86', fontWeight: 800, lineHeight: 1.55 }}>
            Every challenge becomes easier to handle when we pause long enough to ask: “What is the source, and what
            evidence supports this?”
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
}
