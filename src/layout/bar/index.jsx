import { Box, useTheme } from "@mui/material";
import BarChart from "../../components/BarChart";
import Header from "../../components/Header";
import { tokens } from "../../theme";

const Bar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Box m="20px">
      <Header title="Bar" subtitle="Sales Quantity" />

      <Box height="75vh" border={`1px solid ${colors.grey[100]}`} borderRadius="4px">
        <BarChart />
      </Box>
    </Box>
  );
};

export default Bar;