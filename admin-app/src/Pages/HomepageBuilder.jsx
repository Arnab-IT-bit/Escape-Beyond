import { useEffect, useState } from "react";

import {
  Box,
  Typography,
} from "@mui/material";

import SectionList from "../component/HomepageSection/SectionList";
import EditDrawer from "../component/HomepageSection/EditDrawer";

// import { homepageSections } from "./DummyData";
import { getHero } from "../apis/homeApis";
import { useContact, useHero, useIntro } from "../hooks/homePageHooks";

export default function HomePageBuilder() {
  const [selectedSection, setSelectedSection] =
    useState(null);

  const handleEdit = (section) => {
    setSelectedSection(section);
  };
  const {heroData, loadHero} = useHero()
  const {loadIntro, introData} = useIntro();
  const {loadContact, contactData} = useContact()
  const homepageSections = [
  {
    id: 1,
    type: "hero",
    title: "Hero Section",
    description: "Main banner section",
    image:
      `http://localhost:5000/uploads/destCards/${heroData?.bannerImage}`,
  },

  {
    id: 2,
    type: "intro",
    title: "Intro Section",
    description: "Introduction section",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },

  {
    id: 3,
    type: "destination",
    title: "Destination Section",
    description: "Featured destinations",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
  },

  {
    id: 4,
    type: "about",
    title: "About Section",
    description: "About the travel company",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },

  {
    id: 5,
    type: "news",
    title: "Latest News",
    description: "Latest blogs",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
  },

  {
    id: 6,
    type: "instagram",
    title: "Instagram Gallery",
    description: "Instagram images",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  },

  {
    id: 7,
    type: "contact",
    title: "Contact Section",
    description: "Contact form section",
    image:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
  },

  {
    id: 8,
    type: "footer",
    title: "Footer Section",
    description: "Footer information",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
];
  return (
    <Box
      sx={{
        p: 3,
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <Typography
        variant="h4"
        fontWeight={700}
        mb={1}
      >
        Home Page Builder
      </Typography>

      <Typography
        color="text.secondary"
        mb={4}
      >
        Manage Homepage Sections
      </Typography>

      <SectionList
        sections={homepageSections}
        onEdit={handleEdit}
        
      />

      <EditDrawer
        open={Boolean(selectedSection)}
        selectedSection={selectedSection}
        onClose={() =>
          setSelectedSection(null)
        }
        fetchHero={loadHero}
        fetchIntro={loadIntro}
        fetchContact={loadContact}
      />
    </Box>
  );
}