import { Drawer, Box } from "@mui/material";

import HeroEditor from "../Editors/HeroEditor";
import IntroEditor from "../Editors/IntroEditor";
import AboutEditor from "../Editors/AboutEditor";
import ContactEditor from "../Editors/ContactEditor";
import DestinationEditor from "../Editors/DestinationEditor/DestinationEditor";

export default function EditDrawer({
  open,
  onClose,
  selectedSection,
  fetchHero,
  fetchIntro,
  fetchContact
}) {
  const renderEditor = () => {
    switch (selectedSection?.type) {
      case "hero":
        return <HeroEditor fetchHero={fetchHero} onClose = {onClose} />;

      case "intro":
        return <IntroEditor fetchIntro={fetchIntro} onClose={onClose}/>;
      case "about"  :
        return <AboutEditor/>;
      case "contact":
        return <ContactEditor fetchContact={fetchContact} onClose = {onClose} />
      case "destination"  :
        return <DestinationEditor/>

      default:
        return (
          <Box>
            Editor Coming Soon...
          </Box>
        );
    }
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
    >
      <Box
        sx={{
          width: 450,
          p: 3,
        }}
      >
        {renderEditor()}
      </Box>
    </Drawer>
  );
}