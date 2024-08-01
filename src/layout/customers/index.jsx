import { Box } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { sampleDataCustomers } from "../../data/sampleData";
import Header from "../../components/Header";
import { useTheme } from "@mui/material";

const Customers = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns = [
    { field: "id", headerName: "ID", flex: 0.5 },
    {
      field: "companyName",
      headerName: "Company",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "vat",
      headerName: "VAT",
      flex: 1,
    },
    {
      field: "category",
      headerName: "Category",
      flex: 1,
    },
    {
      field: "streetAddress",
      headerName: "Address",
      flex: 1,
    },
    {
      field: "revenue",
      headerName: "revenue",
      flex: 1,
    },
    {
      field: "contactPerson",
      headerName: "Contact",
      flex: 1,
    },
    {
      field: "zipCode",
      headerName: "Zip Code",
      flex: 1,
    },   
    {
      field: "city",
      headerName: "City",
      flex: 1,
    },
    {
      field: "phoneNumber",
      headerName: "Number",
      flex: 1,
    },
  ];

  return (
    <Box m="20px">
      <Header title="Customers" subtitle="List of Customers" />
      <Box m="40px 0 0 0" height="75vh"
        sx={{
          "& .MuiDataGrid-root": {  border: "none"},
          "& .MuiDataGrid-cell": {borderBottom: "none"},
          "& .name-column--cell": {color: colors.teal[300]},
          "& .MuiDataGrid-columnHeaders": {backgroundColor: colors.teal[700], borderBottom: "none"},
          "& .MuiDataGrid-virtualScroller": { backgroundColor: colors.primary[400]},
          "& .MuiDataGrid-footerContainer": { borderTop: "none",backgroundColor: colors.teal[700]},
          "& .MuiCheckbox-root": {color: `${colors.teal[200]} !important`},
          "& .MuiDataGrid-toolbarContainer .MuiButton-text": {color: `${colors.grey[100]} !important`},
        }}>
        <DataGrid rows={sampleDataCustomers} columns={columns} components={{ Toolbar: GridToolbar }}/>
      </Box>
    </Box>
  );
};

export default Customers;