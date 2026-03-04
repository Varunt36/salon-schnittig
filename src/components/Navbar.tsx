import React, { useState, useEffect, useCallback } from 'react'
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'

interface NavItem {
  label: string
  href: string
}

const navItems: NavItem[] = [
  { label: 'Über uns', href: '#about' },
  { label: 'Leistungen', href: '#services' },
  { label: 'Galerie', href: '#gallery' },
  { label: 'Kontakt', href: '#contact' },
]

const Navbar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const handleNavClick = (href: string) => {
    setDrawerOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleBookingClick = () => {
    setDrawerOpen(false)
    const el = document.querySelector('#contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          transition: 'all 0.4s ease',
          backgroundColor: scrolled
            ? 'rgba(250, 247, 242, 0.95)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(139, 115, 85, 0.15)'
            : 'none',
          zIndex: 1100,
        }}
      >
          <Toolbar
            sx={{
              justifyContent: 'space-between',
              py: { xs: 1.5, md: 2 },
              px: { xs: 2, md: 6 },
            }}
          >
            {/* Logo */}
            <Box
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              sx={{
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              <Box
                component="span"
                sx={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: { xs: '1.4rem', md: '1.7rem' },
                  fontWeight: 300,
                  letterSpacing: '0.15em',
                  color: 'primary.main',
                  lineHeight: 1,
                }}
              >
                SCHNITTIG
              </Box>
              <Box
                component="span"
                sx={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: '0.55rem',
                  fontWeight: 400,
                  letterSpacing: '0.35em',
                  color: 'text.secondary',
                  textTransform: 'uppercase',
                  mt: 0.3,
                }}
              >
                Friseursalon
              </Box>
            </Box>

            {/* Desktop Nav */}
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 4,
              }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  sx={{
                    color: 'text.primary',
                    fontSize: '0.7rem',
                    letterSpacing: '0.2em',
                    fontWeight: 400,
                    p: 0,
                    minWidth: 'auto',
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: -2,
                      left: 0,
                      width: '0%',
                      height: '1px',
                      backgroundColor: 'primary.main',
                      transition: 'width 0.3s ease',
                    },
                    '&:hover::after': { width: '100%' },
                    '&:hover': {
                      color: 'primary.main',
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
              <Button
                variant="outlined"
                onClick={handleBookingClick}
                size="small"
                sx={{ ml: 2, fontSize: '0.65rem' }}
              >
                Termin anfragen
              </Button>
            </Box>

            {/* Mobile Menu Icon */}
            <IconButton
              sx={{ display: { md: 'none' }, color: 'primary.main' }}
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: '100vw',
            backgroundColor: 'background.default',
            borderLeft: '1px solid rgba(139, 115, 85, 0.2)',
          },
        }}
      >
        <Box sx={{ p: 3 }}>
          <IconButton
            onClick={() => setDrawerOpen(false)}
            sx={{ color: 'primary.main', float: 'right' }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ px: 4, pt: 6 }}>
          {navItems.map((item) => (
            <ListItem key={item.label} disablePadding sx={{ mb: 2 }}>
              <ListItemButton
                onClick={() => handleNavClick(item.href)}
                sx={{
                  p: 0,
                  '&:hover': { backgroundColor: 'transparent' },
                }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    sx: {
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '2.5rem',
                      fontWeight: 300,
                      letterSpacing: '0.05em',
                      color: 'text.primary',
                      '&:hover': { color: 'primary.main' },
                      transition: 'color 0.2s',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
          <ListItem disablePadding sx={{ mt: 4 }}>
            <Button
              variant="outlined"
              fullWidth
              onClick={handleBookingClick}
              sx={{ py: 1.5 }}
            >
              Termin anfragen
            </Button>
          </ListItem>
        </List>
      </Drawer>
    </>
  )
}

export default Navbar
