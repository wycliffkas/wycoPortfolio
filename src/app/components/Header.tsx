import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Container,
  IconButton,
  Drawer,
  List,
  ListItemButton
} from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faCode,
  faBriefcase,
  faFolder,
  faEnvelope,
  faBars,
  faXmark
} from "@fortawesome/free-solid-svg-icons";

const navItems = [
  {
    id: "home",
    label: "Home",
    icon: faHome,
    color: "#ff6b9d",
    bg: "rgba(255, 107, 157, 0.1)"
  },
  {
    id: "skills",
    label: "Skills",
    icon: faCode,
    color: "#7f5af0",
    bg: "rgba(127, 90, 240, 0.1)"
  },
  {
    id: "experience",
    label: "Experience",
    icon: faBriefcase,
    color: "#2cb67d",
    bg: "rgba(44, 182, 125, 0.1)"
  },
  {
    id: "projects",
    label: "Projects",
    icon: faFolder,
    color: "#4ecdc4",
    bg: "rgba(78, 205, 196, 0.1)"
  },
  {
    id: "contact",
    label: "Contact",
    icon: faEnvelope,
    color: "#ffa94d",
    bg: "rgba(255, 169, 77, 0.1)"
  }
];

export function Header() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleMobileNav = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: "rgba(15, 5, 35, 0.85)",
        backdropFilter: "blur(20px)",
        boxShadow: "none",
        borderBottom: "1px solid rgba(255, 107, 157, 0.2)"
      }}>
      <Container maxWidth="lg">
        <Toolbar
          sx={{ justifyContent: { xs: "flex-end", md: "center" }, py: 1 }}>
          {/* Desktop nav */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 1,
              border: "1px solid",
              borderImage:
                "linear-gradient(90deg, #ff6b9d, #7f5af0, #2cb67d) 1",
              borderRadius: "50px",
              padding: "8px 16px",
              backgroundColor: "rgba(127, 90, 240, 0.08)",
              boxShadow: "0 4px 20px rgba(127, 90, 240, 0.15)"
            }}>
            {navItems.map((item) => (
              <Button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                sx={{
                  color: "#fff",
                  textTransform: "none",
                  "&:hover": { color: item.color, backgroundColor: item.bg }
                }}>
                <FontAwesomeIcon
                  icon={item.icon}
                  style={{ marginRight: "8px" }}
                />
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Mobile nav */}
          <IconButton
            aria-label="Open navigation menu"
            onClick={() => setOpen(true)}
            sx={{
              display: { xs: "inline-flex", md: "none" },
              color: "#fff",
              border: "1px solid rgba(127, 90, 240, 0.4)"
            }}>
            <FontAwesomeIcon icon={faBars} />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: {
            width: 260,
            backgroundColor: "rgba(15, 5, 35, 0.95)",
            backdropFilter: "blur(20px)",
            borderLeft: "1px solid rgba(255, 107, 157, 0.2)"
          }
        }}>
        <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
          <IconButton
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            sx={{ color: "#fff" }}>
            <FontAwesomeIcon icon={faXmark} />
          </IconButton>
        </Box>
        <List sx={{ px: 1 }}>
          {navItems.map((item) => (
            <ListItemButton
              key={item.id}
              onClick={() => handleMobileNav(item.id)}
              sx={{
                color: "#fff",
                borderRadius: 2,
                gap: 1.5,
                "&:hover": { color: item.color, backgroundColor: item.bg }
              }}>
              <FontAwesomeIcon icon={item.icon} fixedWidth />
              {item.label}
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
