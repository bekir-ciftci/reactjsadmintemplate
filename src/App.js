import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Topbar from "./layout/global/Topbar";
import Sidebar from "./layout/global/Sidebar";
import Overview from "./layout/overview";
import Team from "./layout/team";
import Invoices from "./layout/invoices";
import Contacts from "./layout/contacts";
import Customers from "./layout/customers";
import NewCustomer from "./layout/newcustomer";
import Bills from "./layout/bills";
import Contracts from "./layout/contracts";
import NewDocument from "./layout/newdocument";
import Bar from "./layout/bar";
import NewUser from "./layout/newuser";
import Line from "./layout/line";
import Pie from "./layout/pie";
import FAQ from "./layout/faq";
import Messages from "./layout/messages";
import Geography from "./layout/geography";
import Profile from "./layout/profile";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { ColorModeContext, useMode } from "./theme";
import Calendar from "./layout/calendar/calendar";

function App() {
  const [theme, colorMode] = useMode();
  const [isSidebar, setIsSidebar] = useState(true);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="app">
          <Sidebar isSidebar={isSidebar} />
          <main className="content">
            <Topbar setIsSidebar={setIsSidebar} />
            <Routes>
              <Route path="/" element={<Overview/>}/>
              <Route path="/team" element={<Team/>}/>
              <Route path="/contacts" element={<Contacts/>}/>
              <Route path="/customers" element={<Customers/>}/>
              <Route path="/new/customer" element={<NewCustomer/>}/>
              <Route path="/bills" element={<Bills/>}/>
              <Route path="/contracts" element={<Contracts/>}/>
              <Route path="/invoices" element={<Invoices/>}/>
              <Route path="/new/document" element={<NewDocument/>}/>
              <Route path="/new/user" element={<NewUser/>}/>
              <Route path="/bar" element={<Bar/>}/>
              <Route path="/pie" element={<Pie/>}/>
              <Route path="/line" element={<Line/>}/>
              <Route path="/faq" element={<FAQ/>}/>
              <Route path="/messages" element={<Messages/>}/>
              <Route path="/calendar" element={<Calendar/>}/>
              <Route path="/geography" element={<Geography/>}/>
              <Route path="/profile" element={<Profile/>}/>
            </Routes>
          </main>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;