import React from 'react'
import { Box, Container, Typography, Grid } from '@mui/material'
import ContentCutIcon from '@mui/icons-material/ContentCut'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import FavoriteIcon from '@mui/icons-material/Favorite'

interface StatCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, description }) => (
  <Box
    sx={{
      p: 4,
      border: '1px solid rgba(139, 115, 85, 0.12)',
      position: 'relative',
      overflow: 'hidden',
      transition: 'border-color 0.3s ease, transform 0.3s ease',
      '&:hover': {
        borderColor: 'rgba(139, 115, 85, 0.35)',
        transform: 'translateY(-4px)',
      },
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background:
          'linear-gradient(to right, transparent, rgba(139,115,85,0.5), transparent)',
        transform: 'scaleX(0)',
        transition: 'transform 0.4s ease',
      },
      '&:hover::before': {
        transform: 'scaleX(1)',
      },
    }}
  >
    <Box sx={{ color: 'primary.main', mb: 2, '& svg': { fontSize: '1.8rem' } }}>
      {icon}
    </Box>
    <Typography
      variant="h5"
      sx={{ mb: 1.5, color: 'text.primary', fontSize: '1.3rem' }}
    >
      {title}
    </Typography>
    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.9 }}>
      {description}
    </Typography>
  </Box>
)

const About: React.FC = () => {
  return (
    <Box
      component="section"
      id="about"
      sx={{
        py: { xs: 10, md: 16 },
        position: 'relative',
        background: 'linear-gradient(180deg, #faf7f2 0%, #f9f6f1 100%)',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 3, md: 8 } }}>
        <Grid container spacing={8} alignItems="center">
          {/* Left text */}
          <Grid item xs={12} md={5}>
            <Typography
              variant="overline"
              sx={{
                color: 'primary.main',
                fontSize: '0.6rem',
                letterSpacing: '0.4em',
                display: 'block',
                mb: 3,
              }}
            >
              Über uns
            </Typography>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: '2.8rem', md: '3.8rem' }, mb: 3, lineHeight: 1.1 }}
            >
              Handwerk mit{' '}
              <Box component="em" sx={{ color: 'primary.main', fontStyle: 'italic' }}>
                Leidenschaft
              </Box>
            </Typography>
            <Box
              sx={{
                width: 50,
                height: 1,
                backgroundColor: 'primary.main',
                mb: 4,
              }}
            />
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3 }}>
              Bei Salon Schnittig steht Ihr Wohlbefinden im Mittelpunkt. 
              Wir begrüßen Sie herzlich — ganz ohne Termin. Kommen Sie einfach vorbei 
              und lassen Sie sich von unserem erfahrenen Team verwöhnen.
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
              Egal ob klassischer Schnitt, moderne Coloration oder ein neues Styling — 
              wir nehmen uns Zeit für Sie und Ihren ganz persönlichen Look. 
              Ihr Lächeln ist unser schönster Erfolg.
            </Typography>

            {/* Hours preview */}
            <Box
              sx={{
                borderLeft: '2px solid',
                borderColor: 'primary.main',
                pl: 3,
                py: 1,
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  color: 'primary.main',
                  fontSize: '0.65rem',
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  mb: 1.5,
                }}
              >
                Öffnungszeiten
              </Typography>
              {[
                { day: 'Mo – Fr', time: '09:00 – 18:00 Uhr' },
                { day: 'Samstag', time: '09:00 – 14:00 Uhr' },
                { day: 'Sonntag', time: 'Geschlossen' },
              ].map(({ day, time }) => (
                <Box
                  key={day}
                  sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', fontSize: '0.8rem', fontWeight: 300 }}
                  >
                    {day}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.primary', fontSize: '0.8rem', fontWeight: 400 }}
                  >
                    {time}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Right cards */}
          <Grid item xs={12} md={7}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <StatCard
                  icon={<ContentCutIcon />}
                  title="Präzision & Stil"
                  description="Jeder Schnitt ist ein Kunstwerk. Wir arbeiten mit Sorgfalt und Können, um Ihren Wunsch-Look zu verwirklichen."
                />
              </Grid>
              <Grid item xs={12} sm={6} sx={{ mt: { sm: 4 } }}>
                <StatCard
                  icon={<AccessTimeIcon />}
                  title="Ohne Wartezeit"
                  description="Walk-in willkommen! Kommen Sie einfach vorbei — keine Terminvereinbarung notwendig."
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <StatCard
                  icon={<FavoriteIcon />}
                  title="Mit Herz dabei"
                  description="Wir hören zu, beraten ehrlich und sorgen dafür, dass Sie sich rundum wohl und wunderschön fühlen."
                />
              </Grid>
              <Grid item xs={12} sm={6} sx={{ mt: { sm: -4 } }}>
                <Box
                  sx={{
                    height: '100%',
                    minHeight: 180,
                    background: `
                      linear-gradient(135deg, rgba(139, 115, 85, 0.08) 0%, rgba(139, 115, 85, 0.02) 100%)
                    `,
                    border: '1px solid rgba(139, 115, 85, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    p: 3,
                  }}
                >
                  <Typography
                    variant="h1"
                    sx={{
                      fontSize: '4rem',
                      color: 'primary.main',
                      lineHeight: 1,
                      mb: 1,
                    }}
                  >
                    ✂
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      fontSize: '0.65rem',
                      letterSpacing: '0.3em',
                      textTransform: 'uppercase',
                      textAlign: 'center',
                    }}
                  >
                    Ihr Friseur
                    <br />
                    in Magdeburg
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default About
