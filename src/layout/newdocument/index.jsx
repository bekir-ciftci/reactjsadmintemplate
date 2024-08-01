import { Box, Button, TextField } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import Header from "../../components/Header";

const NewDocument = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");

  const handleFormSubmit = (values) => {
    console.log(values);
  };

  return (
    <Box m="20px">
      <Header title="New Document" subtitle="Create a New Document" />

      <Formik onSubmit={handleFormSubmit} initialValues={initialValues} validationSchema={checkoutSchema}>
        {({ values, errors, touched,  handleBlur, handleChange, handleSubmit
        }) => (
          <form onSubmit={handleSubmit}>
            <Box  display="grid" gap="30px" gridTemplateColumns="repeat(4, minmax(0, 1fr))" sx={{ "& > div": { gridColumn: isNonMobile ? undefined : "span 4" }}}>

              <TextField fullWidth variant="filled" type="text" label="Headline" onBlur={handleBlur} onChange={handleChange} value={values.headline} name="headline" error={!!touched.headline && !!errors.headline} helperText={touched.headline && errors.headline} sx={{ gridColumn: "span 2" }}/>

              <TextField fullWidth variant="filled" type="text"
                label="Description" onBlur={handleBlur} onChange={handleChange} value={values.description}
                name="description" error={!!touched.description && !!errors.description} helperText={touched.description && errors.description} sx={{ gridColumn: "span 2" }} />

              <TextField  fullWidth variant="filled" type="text" label="Amount" onBlur={handleBlur} onChange={handleChange} value={values.amount} name="amount" error={!!touched.amount && !!errors.amount} helperText={touched.amount && errors.amount} sx={{ gridColumn: "span 4" }}/>

              <TextField fullWidth variant="filled" type="text" label="Balance" onBlur={handleBlur} onChange={handleChange} value={values.balance} name="balance" error={!!touched.balance && !!errors.balance} helperText={touched.balance && errors.balance} sx={{ gridColumn: "span 4" }}
              />
            </Box>
            <Box display="flex" justifyContent="end" mt="20px">
              <Button type="submit" color="secondary" variant="contained">
                Create New Document
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

const checkoutSchema = yup.object().shape({
  headline: yup.string().required("required"),
  description: yup.string().required("required"),
  amount: yup.string().required("required"),
  balance: yup.string().required("required"),
});
const initialValues = {
  headline: "",
  description: "",
  amount: "",
  balance: "",
};

export default NewDocument;