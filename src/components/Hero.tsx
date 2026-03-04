import React, { useEffect, useRef } from 'react'
import { Box, Typography, Button, Container } from '@mui/material'
import { heroData } from '../data'

const Hero: React.FC = () => {
  const headlineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = headlineRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(40px)'
    const timer = setTimeout(() => {
      el.style.transition = 'opacity 1.2s ease, transform 1.2s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 200)
    return () => clearTimeout(timer)
  }, [])

  const handleContactScroll = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleServicesScroll = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Box
      component="section"
      id="hero"
      sx={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: `url('${heroData.coverImage}') center/cover no-repeat,
          radial-gradient(ellipse at 70% 50%, rgba(45, 90, 78, 0.2) 0%, transparent 60%),
          linear-gradient(180deg, rgba(45, 90, 78, 0.5) 0%, rgba(45, 90, 78, 0.4) 100%)`,
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Decorative lines */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          right: { xs: '10%', md: '20%' },
          width: '1px',
          height: { xs: '25vh', md: '40vh' },
          background:
            'linear-gradient(to bottom, transparent, rgba(212, 175, 55, 0.4), transparent)',
          animation: 'fadeIn 2s ease 0.5s both',
          '@keyframes fadeIn': {
            from: { opacity: 0 },
            to: { opacity: 1 },
          },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: { xs: '10%', md: '15%' },
          width: '1px',
          height: { xs: '15vh', md: '30vh' },
          background:
            'linear-gradient(to top, transparent, rgba(212, 175, 55, 0.3), transparent)',
          animation: 'fadeIn 2s ease 0.8s both',
        }}
      />

      {/* Background text watermark */}
      <Box
        sx={{
          position: 'absolute',
          right: { xs: '-10%', md: '2%' },
          top: '50%',
          transform: 'translateY(-50%) rotate(90deg)',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: { xs: '4rem', sm: '6rem', md: '10rem' },
          fontWeight: 300,
          color: 'rgba(255, 255, 255, 0.1)',
          letterSpacing: '0.3em',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}
      >
        SCHNITTIG
      </Box>

      <Container maxWidth="lg" sx={{ px: { xs: 3, md: 8 } }}>
        <Box ref={headlineRef} sx={{ maxWidth: { xs: '100%', md: '65%' } }}>
          {/* Overline */}
          <Typography
            variant="overline"
            sx={{
              color: '#d4af37',
              fontSize: { xs: '0.7rem', md: '0.8rem' },
              letterSpacing: '0.4em',
              display: 'block',
              mb: 3,
              opacity: 0,
              animation: 'fadeUp 0.8s ease 0.4s forwards',
              '@keyframes fadeUp': {
                from: { opacity: 0, transform: 'translateY(20px)' },
                to: { opacity: 1, transform: 'translateY(0)' },
              },
            }}
          >
            {heroData.tagline}
          </Typography>

          {/* Main headline */}
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '5.5rem', lg: '7rem' },
              lineHeight: 0.9,
              color: '#ffffff',
              mb: 1,
              opacity: 0,
              animation: 'fadeUp 0.9s ease 0.5s forwards',
            }}
          >
            {heroData.headline}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '1.1rem', md: '1.3rem' },
              lineHeight: 1.6,
              color: 'rgba(255, 255, 255, 0.9)',
              maxWidth: 600,
              mb: 4,
              opacity: 0,
              animation: 'fadeUp 0.9s ease 0.65s forwards',
            }}
          >
            {heroData.description}
          </Typography>

          {/* Divider line */}
          <Box
            sx={{
              width: 60,
              height: 2,
              backgroundColor: '#d4af37',
              mb: 4,
              opacity: 0,
              animation: 'fadeUp 0.8s ease 0.8s forwards',
            }}
          />

          {/* Subtitle */}
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.85)',
              maxWidth: 420,
              mb: 6,
              fontSize: { xs: '1rem', md: '1.1rem' },
              opacity: 0,
              animation: 'fadeUp 0.8s ease 0.9s forwards',
            }}
          >
            Experience the ultimate luxury in hair care and styling.
          </Typography>

          {/* Buttons */}
          <Box
            sx={{
              display: 'flex',
              gap: { xs: 1, md: 2 },
              flexWrap: 'wrap',
              opacity: 0,
              animation: 'fadeUp 0.8s ease 1.0s forwards',
            }}
          >
            <Button
              variant="contained"
              size="large"
              onClick={handleContactScroll}
              sx={{ fontSize: { xs: '0.75rem', md: '0.9rem' } }}
            >
              {heroData.cta.primary}
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={handleServicesScroll}
              sx={{
                fontSize: { xs: '0.75rem', md: '0.9rem' },
                borderColor: '#ffffff',
                color: '#ffffff',
                '&:hover': {
                  borderColor: '#d4af37',
                  backgroundColor: 'transparent',
                },
              }}
            >
              {heroData.cta.secondary}
            </Button>
          </Box>

          {/* Walk-in badge */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.5,
              mt: 4,
              px: 2.5,
              py: 1,
              border: '1px solid rgba(139, 115, 85, 0.25)',
              opacity: 0,
              animation: 'fadeUp 0.8s ease 1.1s forwards',
              flexWrap: 'wrap',
              fontSize: { xs: '0.55rem', md: '0.65rem' },
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: '#4caf50',
                boxShadow: '0 0 8px #4caf50',
              }}
            />
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontSize: 'inherit',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              Walk-in willkommen · Ohne Termin
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* Scroll indicator */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1,
          opacity: 0,
          animation: 'fadeIn 1s ease 1.5s forwards',
        }}
      >
        <Typography
          sx={{
            fontSize: '0.55rem',
            letterSpacing: '0.3em',
            color: 'text.secondary',
            textTransform: 'uppercase',
          }}
        >
          Entdecken
        </Typography>
        <Box
          sx={{
            width: 1,
            height: 50,
            background:
              'linear-gradient(to bottom, rgba(139,115,85,0.6), transparent)',
            '@keyframes scrollLine': {
              '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
              '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
              '51%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
              '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
            },
            animation: 'scrollLine 2s ease infinite',
          }}
        />
      </Box>
    </Box>
  )
}

export default Hero
