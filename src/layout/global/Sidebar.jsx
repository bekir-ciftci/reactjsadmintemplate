import { useState } from "react";
import { ProSidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { Link } from "react-router-dom";
import "react-pro-sidebar/dist/css/styles.css";
import { tokens } from "../../theme";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import StoreIcon from '@mui/icons-material/Store';
import AddBusinessIcon from '@mui/icons-material/AddBusiness';
import ArticleIcon from '@mui/icons-material/Article';
import ReceiptIcon from '@mui/icons-material/Receipt';
import NoteAddIcon from '@mui/icons-material/NoteAdd';

const Item = ({ title, to, icon, selected, setSelected }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <MenuItem active={selected === title} style={{ color: colors.grey[100] }} onClick={() => setSelected(title)} icon={icon} >
      <Typography>{title}</Typography>
      <Link to={to} />
    </MenuItem>
  );
};

const Sidebar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selected, setSelected] = useState("Overview");

  return (
    <Box
      sx={{
        "& .pro-sidebar-inner": { background: `${colors.primary[400]} !important`},
        "& .pro-icon-wrapper": { backgroundColor: "transparent !important"},
        "& .pro-inner-item": { padding: "5px 35px 5px 20px !important"},
        "& .pro-inner-item:hover": { color: "#4DB6AC !important"},
        "& .pro-menu-item.active": { color: "#00796B !important"}}}
    >
      <ProSidebar collapsed={isCollapsed}>
        <Menu iconShape="square">
          {/* LOGO AND BURGER MENU ICON */}
          <MenuItem onClick={() => setIsCollapsed(!isCollapsed)} icon={isCollapsed ? <MenuOutlinedIcon /> : undefined} style={{color: colors.grey[100]}} >
            {!isCollapsed && (
              <Box display="flex" justifyContent="space-between" alignItems="center" ml="10px" >
              <Box display="flex" justifyContent="center" alignItems="center">
                <img alt="logo" width="70px" height="70px" src={`../../assets/logo1.png`} style={{ cursor: "pointer"}}/>
              </Box>
                <Typography variant="h3" color={colors.grey[100]}>
                  BEKO
                </Typography>
                <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
                  <MenuOutlinedIcon />
                </IconButton>
              </Box>
            )}
          </MenuItem>
          {/* ITEMS */}
          <Box paddingLeft={isCollapsed ? undefined : "10%"}>
            <Item title="Overview" to="/" icon={<HomeOutlinedIcon />} selected={selected} setSelected={setSelected}/>

            <Typography variant="h6" color={colors.grey[300]} sx={{ ml: "20px", textDecoration: 'underline' }}>
              Business
            </Typography>
            <Item title="Customers" to="/customers" icon={<StoreIcon />} selected={selected} setSelected={setSelected}/>
            <Item title="Create Customer" to="/new/customer" icon={<AddBusinessIcon />} selected={selected} setSelected={setSelected}/>
            <Item title="Contact Information" to="/contacts" icon={<ContactsOutlinedIcon />} selected={selected} setSelected={setSelected}/>

            <Typography variant="h6" color={colors.grey[300]} sx={{ ml: "20px", textDecoration: 'underline' }}>
              Documents
            </Typography>
            <Item title="Contracts" to="/contracts" icon={<ArticleIcon />} selected={selected} setSelected={setSelected}/>
            <Item title="Bills" to="/bills" icon={<ReceiptIcon />} selected={selected} setSelected={setSelected}/>
            <Item title="Invoices Balances" to="/invoices" icon={<ReceiptOutlinedIcon />} selected={selected} setSelected={setSelected}/>
            <Item title="Create Document" to="/new/document" icon={<NoteAddIcon />} selected={selected} setSelected={setSelected}/>

            <Typography variant="h6" color={colors.grey[300]} sx={{ ml: "20px", textDecoration: 'underline' }}>
              Managment
            </Typography>
            <Item title="My Team" to="/team" icon={<PeopleOutlinedIcon />} selected={selected}setSelected={setSelected}/>
            <Item title="Create User" to="/new/user" icon={<PersonAddAltIcon />} selected={selected} setSelected={setSelected}/>
            <Item title="Calendar" to="/calendar" icon={<CalendarTodayOutlinedIcon />} selected={selected} setSelected={setSelected}/>
            
            <Typography variant="h6" color={colors.grey[300]} sx={{ ml: "20px", textDecoration: 'underline'}}>
              Charts
            </Typography>
            <Item title="Bar Chart" to="/bar" icon={<BarChartOutlinedIcon />} selected={selected} setSelected={setSelected}/>
            <Item title="Pie Chart" to="/pie" icon={<PieChartOutlineOutlinedIcon />} selected={selected} setSelected={setSelected}/>
            <Item
              title="Line Chart"
              to="/line"
              icon={<TimelineOutlinedIcon />}
              selected={selected}
              setSelected={setSelected}
            />
            <Item title="Geography Chart" to="/geography" icon={<MapOutlinedIcon />} selected={selected} setSelected={setSelected}/>
          </Box>
          <br/>
          {!isCollapsed && (
            <Box>
              <Box display="flex" justifyContent="center" alignItems="center">
                <img alt="profile-user" width="100px" height="100px" src={`../../assets/profile_picture.png`} style={{ cursor: "pointer", borderRadius: "50%" }}/>
              </Box>
              <Box textAlign="center">
                <Typography variant="h2" color={colors.grey[100]} fontWeight="bold" sx={{ m: "10px 0 0 0" }}>
                  USERNAME
                </Typography>
                <Typography variant="h5" color={colors.teal[500]}>
                  USERROLE
                </Typography>
              </Box>
            </Box>
          )}
        </Menu>
      </ProSidebar>
    </Box>
  );
};

export default Sidebar;
