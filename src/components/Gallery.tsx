import React, { useState } from 'react'
import { Box, Container, Typography, Modal, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { galleryData } from '../data'

interface GalleryItem {
  id: number
  label: string
  image: string
  category: string
}

const Gallery: React.FC = () => {
  const [selected, setSelected] = useState<GalleryItem | null>(null)

  return (
    <Box
      component="section"
      id="gallery"
      sx={{
        py: { xs: 10, md: 16 },
        background: 'linear-gradient(180deg, #f8f7f5 0%, #f0ede8 100%)',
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
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            mb: 8,
            flexWrap: 'wrap',
            gap: 3,
          }}
        >
          <Box>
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
              Unsere Arbeiten
            </Typography>
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: '2rem', md: '3.8rem' }, lineHeight: 1.1 }}
            >
              Galerie &{' '}
              <Box component="em" sx={{ color: 'primary.main', fontStyle: 'italic' }}>
                Inspiration
              </Box>
            </Typography>
          </Box>
          <Box>
            <Box
              component="a"
              href="https://www.instagram.com/salonschnittig/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                textDecoration: 'none',
                color: 'text.secondary',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                transition: 'color 0.2s',
                '&:hover': { color: 'primary.main' },
              }}
            >
              <Box
                component="span"
                sx={{ fontSize: '1.2rem', color: 'primary.main' }}
              >
                ◈
              </Box>
              @salonschnittig
            </Box>
          </Box>
        </Box>

        {/* Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gridTemplateRows: 'auto',
            gap: 3,
          }}
        >
          {galleryData.map((item, index) => (
            <Box
              key={item.id}
              onClick={() => setSelected(item)}
              sx={{
                gridColumn: {
                  xs: '1',
                  sm: index === 1 || index === 5 ? 'span 2' : 'span 1',
                  md: index === 1 || index === 5 ? 'span 2' : 'span 1',
                },
                aspectRatio: (index === 1 || index === 5) ? '16/7' : '4/5',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.4s ease, filter 0.3s ease',
                '&:hover': {
                  transform: 'scale(0.98)',
                  filter: 'brightness(1.1)',
                },
                '&:hover .gallery-overlay': {
                  opacity: 1,
                },
              }}
            >
              {/* Image */}
              <Box
                component="img"
                src={item.image}
                alt={item.label}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />

              {/* Overlay */}
              <Box
                className="gallery-overlay"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(45, 90, 78, 0.8)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  backdropFilter: 'blur(2px)',
                }}
              >
                <Typography
                  sx={{
                    color: '#ffffff',
                    fontSize: { xs: '1.4rem', md: '1.8rem' },
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 300,
                    letterSpacing: '0.05em',
                    textAlign: 'center',
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>

      {/* Modal */}
      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box
          sx={{
            position: 'relative',
            maxWidth: '90vw',
            maxHeight: '90vh',
            outline: 'none',
          }}
        >
          {selected && (
            <>
              <Box
                component="img"
                src={selected.image}
                alt={selected.label}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  maxHeight: '90vh',
                }}
              />
              <IconButton
                onClick={() => setSelected(null)}
                sx={{
                  position: 'absolute',
                  top: -50,
                  right: 0,
                  color: '#ffffff',
                  '&:hover': { color: 'primary.light' },
                }}
              >
                <CloseIcon fontSize="large" />
              </IconButton>
            </>
          )}
        </Box>
      </Modal>
    </Box>
  )
}
export default Gallery