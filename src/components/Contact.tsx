import React from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
} from '@mui/material'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import PhoneIcon from '@mui/icons-material/Phone'
import EmailIcon from '@mui/icons-material/Email'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import { contactData } from '../data'

const Contact: React.FC = () => {

  return (
    <Box
      component="section"
      id="contact"
      sx={{
        py: { xs: 10, md: 16 },
        background: 'linear-gradient(180deg, #f8f7f5 0%, #faf7f2 100%)',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background:
            'linear-gradient(to right, transparent, rgba(45, 90, 78, 0.3), transparent)',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 3, md: 8 } }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 12 }}>
          <Typography
            variant="overline"
            sx={{
              color: 'primary.main',
              fontSize: { xs: '0.7rem', md: '0.8rem' },
              letterSpacing: '0.4em',
              display: 'block',
              mb: 3,
            }}
          >
            {contactData.tagline}
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: '2rem', md: '3.8rem' }, mb: 3, lineHeight: 1.2 }}
          >
            {contactData.headline}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              maxWidth: 600,
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.1rem' },
            }}
          >
            {contactData.description}
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 4, md: 8 }}>
          {/* Left: Contact Information */}
          <Grid item xs={12} md={5}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {/* Address */}
              <Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2.5,
                  }}
                >
                  <LocationOnIcon
                    sx={{
                      color: 'primary.main',
                      fontSize: '1.3rem',
                      mt: 0.5,
                      flexShrink: 0,
                    }}
                  />
                  <Box>
                    <Typography
                      variant="overline"
                      sx={{
                        color: 'primary.main',
                        fontSize: '0.7rem',
                        letterSpacing: '0.3em',
                        display: 'block',
                        mb: 1,
                      }}
                    >
                      Adresse
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        color: 'text.primary',
                        lineHeight: 1.8,
                        fontSize: '1.05rem',
                      }}
                    >
                      {contactData.address}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Phone */}
              <Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2.5,
                  }}
                >
                  <PhoneIcon
                    sx={{
                      color: 'primary.main',
                      fontSize: '1.3rem',
                      mt: 0.5,
                      flexShrink: 0,
                    }}
                  />
                  <Box>
                    <Typography
                      variant="overline"
                      sx={{
                        color: 'primary.main',
                        fontSize: '0.7rem',
                        letterSpacing: '0.3em',
                        display: 'block',
                        mb: 1,
                      }}
                    >
                      Telefon
                    </Typography>
                    <Box
                      component="a"
                      href={`tel:${contactData.phone}`}
                      sx={{
                        color: 'text.primary',
                        textDecoration: 'none',
                        fontSize: '1.05rem',
                        transition: 'color 0.2s',
                        '&:hover': { color: 'primary.main' },
                      }}
                    >
                      {contactData.phone}
                    </Box>
                  </Box>
                </Box>
              </Box>

              {/* Email */}
              <Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2.5,
                  }}
                >
                  <EmailIcon
                    sx={{
                      color: 'primary.main',
                      fontSize: '1.3rem',
                      mt: 0.5,
                      flexShrink: 0,
                    }}
                  />
                  <Box>
                    <Typography
                      variant="overline"
                      sx={{
                        color: 'primary.main',
                        fontSize: '0.7rem',
                        letterSpacing: '0.3em',
                        display: 'block',
                        mb: 1,
                      }}
                    >
                      E-Mail
                    </Typography>
                    <Box
                      component="a"
                      href={`mailto:${contactData.email}`}
                      sx={{
                        color: 'text.primary',
                        textDecoration: 'none',
                        fontSize: '1.05rem',
                        transition: 'color 0.2s',
                        '&:hover': { color: 'primary.main' },
                      }}
                    >
                      {contactData.email}
                    </Box>
                  </Box>
                </Box>
              </Box>

              {/* Hours */}
              <Box>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2.5,
                  }}
                >
                  <AccessTimeIcon
                    sx={{
                      color: 'primary.main',
                      fontSize: '1.3rem',
                      mt: 0.5,
                      flexShrink: 0,
                    }}
                  />
                  <Box>
                    <Typography
                      variant="overline"
                      sx={{
                        color: 'primary.main',
                        fontSize: '0.7rem',
                        letterSpacing: '0.3em',
                        display: 'block',
                        mb: 1.5,
                      }}
                    >
                      Öffnungszeiten
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.primary',
                        fontSize: '1rem',
                        lineHeight: 1.8,
                      }}
                    >
                      {contactData.hours.weekday}
                      <br />
                      {contactData.hours.saturday}
                      <br />
                      {contactData.hours.sunday}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* CTA Button */}
              {/* Removed - button no longer needed */}
            </Box>
          </Grid>

          {/* Right: Map */}
          <Grid item xs={12} md={7}>
            <Box
              sx={{
                position: 'relative',
                height: { xs: 400, md: 550 },
                borderRadius: '2px',
                overflow: 'hidden',
                border: '1px solid rgba(45, 90, 78, 0.15)',
                boxShadow: '0 10px 40px rgba(45, 90, 78, 0.08)',
              }}
            >
              <iframe
                src={contactData.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  display: 'block',
                }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default Contact