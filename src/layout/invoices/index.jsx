import { Box, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { sampleDataInvoices } from "../../data/sampleData";
import Header from "../../components/Header";

const Invoices = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const columns = [
    { field: "id", headerName: "ID" },
    {
      field: "customer",
      headerName: "Customer",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "description",
      headerName: "Description",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "balance",
      headerName: "Balance",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "amount",
      headerName: "Amount",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "invoiceDate",
      headerName: "Invoice Date",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "dueDate",
      headerName: "Due Date",
      flex: 1,
      cellClassName: "name-column--cell",
    },
  ];

  return (
    <Box m="20px">
      <Header title="INVOICES" subtitle="List of Invoice Balances" />
      <Box
        m="40px 0 0 0"
        height="75vh"
        sx={{
          "& .MuiDataGrid-root": { border: "none"},
          "& .MuiDataGrid-cell": { borderBottom: "none"},
          "& .name-column--cell": {color: colors.teal[300]},
          "& .MuiDataGrid-columnHeaders": {backgroundColor: colors.teal[700], borderBottom: "none"},
          "& .MuiDataGrid-virtualScroller": { backgroundColor: colors.primary[400]},
          "& .MuiDataGrid-footerContainer": { borderTop: "none",backgroundColor: colors.teal[700]},
          "& .MuiCheckbox-root": {color: `${colors.teal[200]} !important`}}}
      >
        <DataGrid checkboxSelection rows={sampleDataInvoices} columns={columns} />
      </Box>
    </Box>
  );
};

export default Invoices;