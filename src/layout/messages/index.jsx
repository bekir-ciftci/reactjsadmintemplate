import { Box, useTheme } from "@mui/material";
import Header from "../../components/Header";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { tokens } from "../../theme";

const Messages = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Box m="20px">
      <Header title="Messages" subtitle="New Messages" />

      <Accordion defaultExpanded sx={{ backgroundColor: colors.primary[400]}}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.teal[500]} variant="h5">
            An Important Message
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded sx={{ backgroundColor: colors.primary[400]}}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.teal[500]} variant="h5">
            Another Important Message
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded sx={{ backgroundColor: colors.primary[400]}}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography color={colors.teal[500]} variant="h5">
            Another Important Message
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default Messages;