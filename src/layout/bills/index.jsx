import { Box, Typography } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import { sampleDataBills } from "../../data/sampleData";
import Header from "../../components/Header";
import { useTheme } from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
const Bills = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns = [
    { field: "id", headerName: "ID", flex: 0.5 },
    {
      field: "vendor",
      headerName: "Vendor",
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
      field: "amount",
      headerName: "Amount",
      type: "number",
      headerAlign: "left",
      align: "left",
      cellClassName: "name-column--cell",
    },
    {
        field: "paid",
        headerName: "Paid",
        flex: 1,
        renderCell: ({ row: { paid } }) => {
          return (
            <Box width="70%"  m="0 auto" mt="10px" p="5px" display="flex" justifyContent="center" alignItems="center"
              backgroundColor={
                paid ? colors.teal[600] : colors.redAccent[600]
              } borderRadius="4px">
              {paid ? <CheckCircleIcon /> : <CancelIcon />}
              <Typography color={colors.teal[100]}>
                {paid ? "Paid" : "Unpaid"}
              </Typography>
            </Box>
          );
        },
      },
    {
      field: "dueDate",
      headerName: "dueDate",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "billDate",
      headerName: "billDate",
      flex: 1,
      cellClassName: "name-column--cell",
    }
  ];

  return (
    <Box m="20px">
      <Header title="BILLS" subtitle="List of Bills" />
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
        <DataGrid rows={sampleDataBills} columns={columns} components={{ Toolbar: GridToolbar }}/>
      </Box>
    </Box>
  );
};

export default Bills;