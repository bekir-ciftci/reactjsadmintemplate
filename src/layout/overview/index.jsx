import { Box, Button, IconButton, Typography, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import { sampleDataMessages } from "../../data/sampleData";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import TrafficIcon from "@mui/icons-material/Traffic";
import Header from "../../components/Header";
import LineChart from "../../components/LineChart";
import PieChart from "../../components/PieChart";
import BarChart from "../../components/BarChart";
import StatBox from "../../components/StatBox";
import ProgressCircle from "../../components/ProgressCircle";
import AddBusinessIcon from '@mui/icons-material/AddBusiness';
import PaidIcon from '@mui/icons-material/Paid';
import ArticleIcon from '@mui/icons-material/Article';

const Overview = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box ml="20px" mr="20px">
      {/* HEADER */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="MONTHLY OVERVIEW" subtitle="Welcome to your dashboard" />
      </Box>

      {/* GRID AND CHARTS */}
      <Box display="grid" gridTemplateColumns="repeat(12, 1fr)" gridAutoRows="140px" gap="20px">
        {/* ROW 1 */}
        <Box gridColumn="span 3" display="flex" alignItems="center" justifyContent="center" sx={{ backgroundColor: colors.primary[400], transition: 'background-color 0.3s ease',  borderRadius: '8px', '&:hover': { backgroundColor: colors.primary[700]}}}>
          <StatBox title=" +32" subtitle="New Customers" progress="0.30" increase="+5%" icon={<AddBusinessIcon sx={{ color: colors.teal[600], fontSize: "26px" }} />}/>
        </Box>

        <Box gridColumn="span 3" display="flex" alignItems="center" justifyContent="center" sx={{ backgroundColor: colors.primary[400], transition: 'background-color 0.3s ease',  borderRadius: '8px', '&:hover': { backgroundColor: colors.primary[700]}}}>
          <StatBox title=" 31,225 €" subtitle="Revenue Generated" progress="0.50" increase="+21%" icon={<PaidIcon sx={{ color: colors.teal[600], fontSize: "26px" }}/>}/>
        </Box>

        <Box gridColumn="span 3" display="flex" alignItems="center" justifyContent="center" sx={{ backgroundColor: colors.primary[400], transition: 'background-color 0.3s ease',  borderRadius: '8px', '&:hover': { backgroundColor: colors.primary[700]}}}>
          <StatBox title=" +12" subtitle="New Contracts" progress="0.75" increase="+14%" icon={ <ArticleIcon sx={{ color: colors.teal[600], fontSize: "26px" }}/> } />
        </Box>

        <Box gridColumn="span 3" display="flex" alignItems="center" justifyContent="center" sx={{ backgroundColor: colors.primary[400], transition: 'background-color 0.3s ease',  borderRadius: '8px', '&:hover': { backgroundColor: colors.primary[700]}}}>
          <StatBox title="1,325,134" subtitle="Traffic Received" progress="0.80" increase="+43%" icon={<TrafficIcon sx={{ color: colors.teal[600], fontSize: "26px" }}/>}/>
        </Box>

        {/* ROW 2 */}
        <Box gridColumn="span 4" gridRow="span 2" backgroundColor={colors.primary[400]} sx={{ backgroundColor: colors.primary[400], transition: 'background-color 0.3s ease',  borderRadius: '8px', '&:hover': { backgroundColor: colors.primary[700]}}}>
          <Box display="flex">
            <Typography variant="h5" fontWeight="600" width="87%" sx={{ padding: "30px 30px 0 30px" }}>
              Sales Quantity
            </Typography>
            <Box>
                <IconButton>
                  <DownloadOutlinedIcon sx={{ fontSize: "26px", color: colors.teal[500], mt: "20px" }}/>
                </IconButton>
              </Box>
          </Box>
          <Box height="250px">
            <BarChart isDashboard={true} />
          </Box>
        </Box>
        
        <Box gridColumn="span 8" gridRow="span 2" sx={{ backgroundColor: colors.primary[400], transition: 'background-color 0.3s ease',  borderRadius: '8px', '&:hover': { backgroundColor: colors.primary[700]}}}>
          <Box mt="25px" p="0 30px" display="flex" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h5" fontWeight="600" color={colors.grey[100]}>
                Revenue Generated
              </Typography>
              <Typography variant="h3" fontWeight="bold" color={colors.teal[500]}>
                $29,342.32
              </Typography>
            </Box>
            <Box>
              <IconButton>
                <DownloadOutlinedIcon sx={{ fontSize: "26px", color: colors.teal[500] }}/>
              </IconButton>
            </Box>
          </Box>
          <Box height="250px" m="-20px 0 0 0">
            <LineChart isDashboard={true} />
          </Box>
        </Box>

        {/* ROW 3 */}
        <Box gridColumn="span 4" gridRow="span 2" backgroundColor={colors.primary[400]} p="30px" sx={{ backgroundColor: colors.primary[400], transition: 'background-color 0.3s ease',  borderRadius: '8px', '&:hover': { backgroundColor: colors.primary[700]}}}>
          <Typography variant="h5" fontWeight="600">
            Progress
          </Typography>
          <Box display="flex" flexDirection="column" alignItems="center" mt="25px">
            <ProgressCircle size="125" />
            <Typography variant="h5" color={colors.teal[500]} sx={{ mt: "15px" }}>
              31,225 € revenue generated
            </Typography>
            <Typography>Includes extra costs</Typography>
          </Box>
        </Box>

        <Box gridColumn="span 4" gridRow="span 2" backgroundColor={colors.primary[400]} padding="30px" sx={{ backgroundColor: colors.primary[400], transition: 'background-color 0.3s ease',  borderRadius: '8px', '&:hover': { backgroundColor: colors.primary[700]}}}>
          <Typography variant="h5" fontWeight="600" sx={{ marginBottom: "15px" }}>
            Detail Revenue
          </Typography>
          <Box height="200px">
            <PieChart isDashboard={true}/>
          </Box>
        </Box>

        <Box gridColumn="span 4" gridRow="span 2" overflow="auto" sx={{ backgroundColor: colors.primary[400], transition: 'background-color 0.3s ease',  borderRadius: '8px', '&:hover': { backgroundColor: colors.primary[700]}}}>
          <Box display="flex" justifyContent="space-between" alignItems="center" borderBottom={`4px solid ${colors.primary[500]}`} colors={colors.grey[100]} p="15px">
            <Typography color={colors.grey[100]} variant="h5" fontWeight="600">
              Messages
            </Typography>
          </Box>
          {sampleDataMessages.map((message, i) => (
            <Box key={`${message.messageId}-${i}`} justifyContent="space-between" alignItems="center" borderBottom={`4px solid ${colors.primary[500]}`} p="15px">
              <Box display="flex" justifyContent="space-between">
                <Typography color={colors.teal[500]} variant="h5" fontWeight="600">
                  {message.subject}
                </Typography>
                <Typography color={colors.grey[100]}>
                  {message.sender}
                </Typography>
              </Box>
              <Box backgroundColor={colors.teal[500]} p="5px 10px" borderRadius="4px">
                ${message.body}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
      <Box>
        <Button sx={{ backgroundColor: colors.teal[700], color: colors.grey[100], fontSize: "14px", fontWeight: "bold",padding: "10px 20px", marginTop: "20px" }}>
          <DownloadOutlinedIcon sx={{ mr: "10px"}} />
          Download Reports
        </Button>
      </Box>
    </Box>
  );
};

export default Overview;