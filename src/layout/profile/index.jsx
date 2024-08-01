import { Box, Typography, useTheme, TextField, Button, Badge, IconButton } from "@mui/material";
import { tokens } from "../../theme";
import useMediaQuery from "@mui/material/useMediaQuery";
import Header from "../../components/Header";
import { Formik } from "formik";
import * as yup from "yup";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const Profile = () => {
    const isNonMobile = useMediaQuery("(min-width:600px)");
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);

    const handleUploadClick = () => {
        console.log('Upload icon clicked');
    };

    const handleFormSubmit = (values) => {
        console.log(values);
    };

    const initialValues = {
        firstName: "",
        lastName: "",
        email: "",
        contact: "",
        address1: "",
        address2: "",
    
    };

    const phoneRegExp = /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;

    const checkoutSchema = yup.object().shape({
    firstName: yup.string().required("required"),
    lastName: yup.string().required("required"),
    email: yup.string().email("invalid email").required("required"),
    contact: yup
        .string()
        .matches(phoneRegExp, "Phone number is not valid")
        .required("required"),
    address1: yup.string().required("required"),
    address2: yup.string().required("required"),
    });
  return (
    <Box m="20px">
        <Header title="PROFILE" subtitle="Welcome to your Profile" />
        <Box display="flex">
            <Box sx={{ p: 2, width: '20%'}}>
                <Box display="flex" justifyContent="center" alignItems="center" >
                    <img alt="profile-user" width="250px" height="250px" src={`../../assets/profile_picture.png`} style={{ cursor: "pointer", borderRadius: "50%" }}/>
                    <Badge overlap="circular" anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        badgeContent={
                            <IconButton onClick={handleUploadClick} style={{  backgroundColor: '#26A69A', width: '40px',  height: '40px', borderRadius: '50%', display: 'flex',  alignItems: 'center',  justifyContent: 'center' , position: 'absolute', bottom: -120, right: 40, border: '2px solid black'}} >
                                <CloudUploadIcon/>
                            </IconButton>
                        }
                    />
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
            <Box sx={{ p: 2, width: '80%'}}>
                <Formik onSubmit={handleFormSubmit} initialValues={initialValues} validationSchema={checkoutSchema} >
                    {({ values, errors, touched, handleBlur, handleChange, handleSubmit}) => (
                    <form onSubmit={handleSubmit}>
                    <Box display="grid" gap="30px" gridTemplateColumns="repeat(4, minmax(0, 1fr))" sx={{"& > div": { gridColumn: isNonMobile ? undefined : "span 4" }}}>
                    <TextField fullWidth variant="filled" type="text" label="First Name" onBlur={handleBlur} onChange={handleChange} value={values.firstName} name="firstName" error={!!touched.firstName && !!errors.firstName} helperText={touched.firstName && errors.firstName} sx={{ gridColumn: "span 2" }}/>

                    <TextField fullWidth variant="filled" type="text" label="Last Name" onBlur={handleBlur} onChange={handleChange} value={values.lastName} name="lastName" error={!!touched.lastName && !!errors.lastName} helperText={touched.lastName && errors.lastName} sx={{ gridColumn: "span 2" }} />

                    <TextField fullWidth variant="filled" type="text" label="Email" onBlur={handleBlur} onChange={handleChange} value={values.email} name="email" error={!!touched.email && !!errors.email} helperText={touched.email && errors.email} sx={{ gridColumn: "span 4" }}/>

                    <TextField fullWidth variant="filled" type="text" label="Contact Number" onBlur={handleBlur} onChange={handleChange} value={values.contact} name="contact" error={!!touched.contact && !!errors.contact} helperText={touched.contact && errors.contact} sx={{ gridColumn: "span 4" }}/>

                    <TextField fullWidth variant="filled" type="text" label="Address 1" onBlur={handleBlur} onChange={handleChange} value={values.address1} name="address1" error={!!touched.address1 && !!errors.address1} helperText={touched.address1 && errors.address1} sx={{ gridColumn: "span 4" }}/>

                    <TextField fullWidth variant="filled" type="text" label="Address 2" onBlur={handleBlur} onChange={handleChange} value={values.address2} name="address2" error={!!touched.address2 && !!errors.address2} helperText={touched.address2 && errors.address2} sx={{ gridColumn: "span 4" }}/>
                    </Box>
                    <Box display="flex" justifyContent="end" mt="20px">
                    <Button type="submit" color="secondary" variant="contained">
                        UPDATE
                    </Button>
                </Box>
            </form>
            )}
        </Formik>
            </Box>
        </Box>
    </Box>
  );
};


export default Profile;