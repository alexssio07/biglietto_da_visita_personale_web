import React from "react";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";
import { useTranslation } from "react-i18next";

// Stile comune dei pulsanti "Visita il sito" / "Vedi su GitHub"
const linkButtonSx = {
  color: "#00e5ff",
  borderColor: "#00e5ff",
  "&:hover": { borderColor: "#00e5ff", bgcolor: "rgba(0, 229, 255, 0.1)" },
};

/**
 * Popup con il dettaglio di un progetto (stessi contenuti della pagina
 * "Tutti i progetti"). Si apre dalla lista dei progetti nella home.
 * `project` = progetto da mostrare (null = popup chiuso), `onClose` lo chiude.
 */
const ProjectDetailDialog = ({ project, onClose }) => {
  const { t } = useTranslation();
  if (!project) return null;

  const base = `projects.items.${project.id}`;
  const features = t(`${base}.features`, { returnObjects: true });
  const isGithub = (url) => url && url.includes("github.com");
  const siteLink = project.link && !isGithub(project.link) ? project.link : null;
  const repoLink = project.repo || (isGithub(project.link) ? project.link : null);

  return (
    <Dialog
      open
      onClose={onClose}
      maxWidth="md"
      fullWidth
      scroll="body"
      aria-labelledby="project-dialog-title"
      slotProps={{
        paper: {
          sx: {
            bgcolor: "#1b1f3b",
            backgroundImage: "none",
            color: "white",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: 3,
            overflow: "hidden",
          },
        },
        backdrop: { sx: { backdropFilter: "blur(4px)" } },
      }}
    >
      {/* Pulsante di chiusura in alto a destra, sopra l'immagine */}
      <IconButton
        onClick={onClose}
        aria-label={t("projectsPage.close")}
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          zIndex: 1,
          color: "white",
          bgcolor: "rgba(0, 0, 0, 0.45)",
          "&:hover": { bgcolor: "rgba(0, 0, 0, 0.65)" },
        }}
      >
        <FaTimes />
      </IconButton>

      <Box
        component="img"
        src={project.image}
        alt={t(`${base}.title`)}
        sx={{
          width: "100%",
          height: { xs: 180, md: 280 },
          objectFit: "cover",
          objectPosition: "top",
          display: "block",
        }}
      />

      <DialogContent sx={{ p: { xs: 2.5, md: 4 } }}>
        <Typography
          id="project-dialog-title"
          variant="h4"
          sx={{ fontWeight: "bold", color: "#00e5ff", mb: 2, fontSize: { xs: "1.6rem", md: "2.1rem" } }}
        >
          {t(`${base}.title`)}
        </Typography>
        <Typography sx={{ mb: 3, lineHeight: 1.7 }}>{t(`${base}.long`)}</Typography>

        <Typography variant="h6" sx={{ color: "#90caf9", mb: 1 }}>
          {t("projectsPage.features")}
        </Typography>
        <Box component="ul" sx={{ pl: 3, mt: 0, mb: 3 }}>
          {Array.isArray(features) &&
            features.map((feature) => (
              <Typography component="li" key={feature} sx={{ mb: 0.5 }}>
                {feature}
              </Typography>
            ))}
        </Box>

        <Typography variant="h6" sx={{ color: "#90caf9", mb: 1 }}>
          {t("projectsPage.technologies")}
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
          {project.technologies.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              size="small"
              sx={{ bgcolor: "rgba(0, 229, 255, 0.1)", color: "white" }}
            />
          ))}
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center" }}>
          {siteLink && (
            <Button
              variant="outlined"
              href={siteLink}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<FaExternalLinkAlt />}
              sx={linkButtonSx}
            >
              {t("projectsPage.site")}
            </Button>
          )}
          {repoLink && (
            <Button
              variant="outlined"
              href={repoLink}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<FaGithub />}
              sx={linkButtonSx}
            >
              {t("projectsPage.github")}
            </Button>
          )}
          {!siteLink && !repoLink && (
            <Typography sx={{ color: "#90caf9", fontStyle: "italic" }}>
              {t("projectsPage.private")}
            </Typography>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDetailDialog;
