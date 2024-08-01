import { Box } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { sampleDataContracts } from "../../data/sampleData";
import Header from "../../components/Header";
import { useTheme } from "@mui/material";

const Contracts = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns = [
    { field: "id", headerName: "ID", flex: 0.5 },
    {
      field: "client",
      headerName: "Client",
      flex: 1,
      cellClassName: "name-column--cell",
    },    
    {
      field: "project",
      headerName: "Project",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "remainingAmount",
      headerName: "Remaining Amount",
      type: "number",
      headerAlign: "left",
      align: "left",
      cellClassName: "name-column--cell",
      flex: 1,
    },
    {
      field: "totalAmount",
      headerName: "Total Amount",
      type: "number",
      headerAlign: "left",
      align: "left",
      cellClassName: "name-column--cell",
      flex: 1,
    },
    {
      field: "contractDate",
      headerName: "Contract Date",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "endDate",
      headerName: "End Date",
      flex: 1,
      cellClassName: "name-column--cell",
    }
  ];

  return (
    <Box m="20px">
      <Header title="CONTRACTS" subtitle="List of Contracts" />
      <Box m="40px 0 0 0"  height="75vh"
        sx={{
          "& .MuiDataGrid-root": { border: "none"},
          "& .MuiDataGrid-cell": { borderBottom: "none"},
          "& .name-column--cell": { color: colors.teal[300]},
          "& .MuiDataGrid-columnHeaders": { backgroundColor: colors.teal[700], borderBottom: "none"},
          "& .MuiDataGrid-virtualScroller": { backgroundColor: colors.primary[400]},
          "& .MuiDataGrid-footerContainer": { borderTop: "none", backgroundColor: colors.teal[700]},
          "& .MuiCheckbox-root": { color: `${colors.teal[200]} !important`},
          "& .MuiDataGrid-toolbarContainer .MuiButton-text": { color: `${colors.grey[100]} !important`}}}
      >
        <DataGrid rows={sampleDataContracts} columns={columns} components={{ Toolbar: GridToolbar }}/>
      </Box>
    </Box>
  );
};

export default Contracts;