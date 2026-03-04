import React, { useState } from 'react'
import { Box, Container, Typography, Grid, Collapse } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import { servicesData } from '../data'

interface Service {
  id: string
  category: string
  icon: string
  items: { name: string; description?: string }[]
}

const services: Service[] = servicesData

interface ServiceAccordionProps {
  service: Service
}

const ServiceAccordion: React.FC<ServiceAccordionProps> = ({ service }) => {
  const [open, setOpen] = useState(false)

  return (
    <Box
      sx={{
        borderBottom: '1px solid rgba(139, 115, 85, 0.15)',
        '&:first-of-type': {
          borderTop: '1px solid rgba(139, 115, 85, 0.15)',
        },
      }}
    >
      <Box
        onClick={() => setOpen(!open)}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          py: { xs: 2.5, md: 3.5 },
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          gap: 2,
          '&:hover .category-text': {
            color: 'primary.main',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, md: 3 }, flex: 1 }}>
          <Typography
            sx={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: { xs: '1.2rem', md: '1.5rem' },
              color: 'primary.main',
              opacity: 0.7,
              lineHeight: 1,
              flexShrink: 0,
            }}
          >
            {service.icon}
          </Typography>
          <Typography
            className="category-text"
            variant="h5"
            sx={{
              fontSize: { xs: '1.1rem', md: '1.6rem' },
              fontWeight: 300,
              transition: 'color 0.2s',
              color: open ? 'primary.main' : 'text.primary',
            }}
          >
            {service.category}
          </Typography>
        </Box>
        <Box sx={{ color: 'primary.main', display: 'flex' }}>
          {open ? <RemoveIcon fontSize="small" /> : <AddIcon fontSize="small" />}
        </Box>
      </Box>

      <Collapse in={open}>
        <Box sx={{ pb: 3, pl: { xs: 0, md: 7 } }}>
          <Grid container spacing={1.5}>
            {service.items.map((item) => (
              <Grid item xs={12} sm={6} key={item.name}>
                <Box
                  sx={{
                    p: { xs: 2, md: 2.5 },
                    border: '1px solid rgba(139, 115, 85, 0.08)',
                    transition: 'border-color 0.2s, background 0.2s',
                    '&:hover': {
                      borderColor: 'rgba(139, 115, 85, 0.25)',
                      background: 'rgba(139, 115, 85, 0.03)',
                    },
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{ color: 'text.primary', mb: 0.5, fontWeight: 400 }}
                  >
                    {item.name}
                  </Typography>
                  {item.description && (
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        fontSize: '0.75rem',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {item.description}
                    </Typography>
                  )}
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Collapse>
    </Box>
  )
}

const Services: React.FC = () => {
  return (
    <Box
      component="section"
      id="services"
      sx={{
        py: { xs: 10, md: 16 },
        background: 'linear-gradient(180deg, #f9f6f1 0%, #faf7f2 100%)',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background:
            'linear-gradient(to right, transparent, rgba(139,115,85,0.3), transparent)',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 3, md: 8 } }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 10 }}>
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
            Was wir anbieten
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: '2.8rem', md: '4rem' }, mb: 3 }}
          >
            Unsere{' '}
            <Box component="em" sx={{ color: 'primary.main', fontStyle: 'italic' }}>
              Leistungen
            </Box>
          </Typography>
          <Box
            sx={{
              width: 50,
              height: 1,
              backgroundColor: 'primary.main',
              mx: 'auto',
              mb: 3,
            }}
          />
          <Typography
            variant="body1"
            sx={{ color: 'text.secondary', maxWidth: 480, mx: 'auto' }}
          >
            Von Haarschnitt bis zur Festfrisur — wir bieten Ihnen ein breites Spektrum
            an Friseurleistungen auf höchstem Niveau.
          </Typography>
        </Box>

        {/* Accordion */}
        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
          {services.map((service) => (
            <ServiceAccordion key={service.id} service={service} />
          ))}
        </Box>

        {/* Price note */}
        <Box
          sx={{
            textAlign: 'center',
            mt: 8,
            p: { xs: 3, md: 4 },
            border: '1px solid rgba(139, 115, 85, 0.12)',
            maxWidth: 500,
            mx: 'auto',
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              fontSize: { xs: '0.7rem', md: '0.75rem' },
              letterSpacing: '0.05em',
              lineHeight: 1.9,
            }}
          >
            Preise auf Anfrage. Für eine genaue Preisauskunft kontaktieren Sie uns
            gerne direkt — wir beraten Sie persönlich und individuell.
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

export default Services
