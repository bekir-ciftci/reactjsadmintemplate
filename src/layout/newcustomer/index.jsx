import { Box, Button, TextField } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import useMediaQuery from "@mui/material/useMediaQuery";
import Header from "../../components/Header";

const NewCustomer = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");

  const handleFormSubmit = (values) => {
    console.log(values);
  };

  return (
    <Box m="20px">
      <Header title="New Customer" subtitle="Create a New Customer" />

      <Formik onSubmit={handleFormSubmit} initialValues={initialValues} validationSchema={checkoutSchema}>
        {({ values, errors, touched,  handleBlur, handleChange, handleSubmit
        }) => (
          <form onSubmit={handleSubmit}>
            <Box  display="grid" gap="30px" gridTemplateColumns="repeat(4, minmax(0, 1fr))" sx={{ "& > div": { gridColumn: isNonMobile ? undefined : "span 4" }}}>

              <TextField fullWidth variant="filled" type="text" label="Company Name" onBlur={handleBlur} onChange={handleChange} value={values.companyName} name="companyName" error={!!touched.companyName && !!errors.companyName} helperText={touched.companyName && errors.companyName} sx={{ gridColumn: "span 2" }}/>

              <TextField fullWidth variant="filled" type="text"
                label="VAT" onBlur={handleBlur} onChange={handleChange} value={values.vat}
                name="vat" error={!!touched.vat && !!errors.vat} helperText={touched.vat && errors.vat} sx={{ gridColumn: "span 2" }} />

              <TextField fullWidth variant="filled" type="text" label="Email"  onBlur={handleBlur} onChange={handleChange} value={values.email}
                name="email" error={!!touched.email && !!errors.email} helperText={touched.email && errors.email} sx={{ gridColumn: "span 4" }}/>

              <TextField  fullWidth variant="filled" type="text" label="Phone Number" onBlur={handleBlur} onChange={handleChange} value={values.phoneNumber}
                name="phoneNumber" error={!!touched.phoneNumber && !!errors.phoneNumber} helperText={touched.phoneNumber && errors.phoneNumber} sx={{ gridColumn: "span 4" }} />

              <TextField  fullWidth variant="filled" type="text" label="City" onBlur={handleBlur} onChange={handleChange} value={values.city} name="city" error={!!touched.city && !!errors.city} helperText={touched.city && errors.city} sx={{ gridColumn: "span 4" }}/>

              <TextField fullWidth variant="filled" type="text" label="Street" onBlur={handleBlur} onChange={handleChange} value={values.streetAddress} name="streetAddress" error={!!touched.streetAddress && !!errors.streetAddress} helperText={touched.streetAddress && errors.streetAddress} sx={{ gridColumn: "span 4" }}
              />
            </Box>
            <Box display="flex" justifyContent="end" mt="20px">
              <Button type="submit" color="secondary" variant="contained">
                Create New Customer
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </Box>
  );
};

const phoneRegExp =
  /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;

const checkoutSchema = yup.object().shape({
  companyName: yup.string().required("required"),
  vat: yup.string().required("required"),
  email: yup.string().email("invalid email").required("required"),
  phoneNumber: yup
    .string()
    .matches(phoneRegExp, "Phone number is not valid")
    .required("required"),
  city: yup.string().required("required"),
  streetAddress: yup.string().required("required"),
});
const initialValues = {
  companyName: "",
  vat: "",
  email: "",
  phoneNumber: "",
  city: "",
  streetAddress: "",
};

export default NewCustomer;