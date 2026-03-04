import React from 'react'
import { Box, Container, Typography, Grid, IconButton } from '@mui/material'
import InstagramIcon from '@mui/icons-material/Instagram'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const navLinks = [
    { label: 'Über uns', href: '#about' },
    { label: 'Leistungen', href: '#services' },
    { label: 'Galerie', href: '#gallery' },
    { label: 'Kontakt', href: '#contact' },
  ]

  const handleNavClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Box
      component="footer"
      sx={{
        borderTop: '1px solid rgba(139, 115, 85, 0.12)',
        py: { xs: 6, md: 8 },
        background: '#f9f6f1',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 3, md: 8 } }}>
        <Grid container spacing={4} justifyContent="space-between" alignItems="flex-start">
          {/* Logo & tagline */}
          <Grid item xs={12} md={4}>
            <Box sx={{ mb: 2 }}>
              <Typography
                sx={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '1.8rem',
                  fontWeight: 300,
                  letterSpacing: '0.15em',
                  color: 'primary.main',
                  lineHeight: 1,
                }}
              >
                SCHNITTIG
              </Typography>
              <Typography
                sx={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '0.55rem',
                  fontWeight: 400,
                  letterSpacing: '0.35em',
                  color: 'text.secondary',
                  textTransform: 'uppercase',
                  mt: 0.5,
                }}
              >
                Friseursalon
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontSize: '0.8rem',
                lineHeight: 1.9,
                maxWidth: 260,
                mt: 2,
              }}
            >
              Ihr Friseur in Magdeburg — ohne Termin, mit Herz und Leidenschaft 
              für schönes Haar.
            </Typography>
            <Box sx={{ mt: 3 }}>
              <IconButton
                disabled
                sx={{
                  color: 'text.secondary',
                  border: '1px solid rgba(139,115,85,0.2)',
                  borderRadius: 0,
                  p: 1,
                  cursor: 'default',
                  '&:hover': {
                    color: 'text.secondary',
                    borderColor: 'rgba(139,115,85,0.2)',
                    backgroundColor: 'transparent',
                  },
                }}
              >
                <InstagramIcon fontSize="small" />
              </IconButton>
            </Box>
          </Grid>

          {/* Navigation */}
          <Grid item xs={6} md={2}>
            <Typography
              variant="overline"
              sx={{
                color: 'primary.main',
                fontSize: '0.6rem',
                letterSpacing: '0.3em',
                display: 'block',
                mb: 2.5,
              }}
            >
              Navigation
            </Typography>
            {navLinks.map((link) => (
              <Box
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                sx={{
                  cursor: 'pointer',
                  mb: 1.5,
                  display: 'block',
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.8rem',
                    transition: 'color 0.2s',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {link.label}
                </Typography>
              </Box>
            ))}
          </Grid>

          {/* Contact info */}
          <Grid item xs={6} md={3}>
            <Typography
              variant="overline"
              sx={{
                color: 'primary.main',
                fontSize: '0.6rem',
                letterSpacing: '0.3em',
                display: 'block',
                mb: 2.5,
              }}
            >
              Kontakt
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontSize: '0.8rem',
                lineHeight: 2,
              }}
            >
              Liebermannstraße 39108
              <br />
              Magdeburg
              <br />
              <Box
                component="a"
                href="tel:03916628673"
                sx={{
                  color: 'text.secondary',
                  textDecoration: 'none',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                03916628673
              </Box>
            </Typography>
          </Grid>

          {/* Hours */}
          <Grid item xs={12} md={3}>
            <Typography
              variant="overline"
              sx={{
                color: 'primary.main',
                fontSize: '0.6rem',
                letterSpacing: '0.3em',
                display: 'block',
                mb: 2.5,
              }}
            >
              Öffnungszeiten
            </Typography>
            {[
              { day: 'Mo – Fr', time: '09:00 – 18:00' },
              { day: 'Sa', time: '09:00 – 14:00' },
              { day: 'So', time: 'Geschlossen' },
            ].map(({ day, time }) => (
              <Box
                key={day}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  mb: 1,
                  gap: 3,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ color: 'text.secondary', fontSize: '0.75rem', minWidth: 40 }}
                >
                  {day}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: 'text.primary', fontSize: '0.75rem', fontWeight: 400 }}
                >
                  {time}
                </Typography>
              </Box>
            ))}
          </Grid>
        </Grid>

        {/* Bottom bar */}
        <Box
          sx={{
            mt: 8,
            pt: 4,
            borderTop: '1px solid rgba(139,115,85,0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.05em' }}
          >
            © {currentYear} Salon Schnittig. Alle Rechte vorbehalten.
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.05em' }}
          >
            Impressum · Datenschutz
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

export default Footer
