import { useIntl } from "react-intl";
import { SidebarMenuItem } from "./SidebarMenuItem";
import PeopleIcon from "@mui/icons-material/People";
import WidgetsIcon from "@mui/icons-material/Widgets";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import CategoryIcon from "@mui/icons-material/Category";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import PaymentsIcon from "@mui/icons-material/Payments";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import NotificationsOutlined from '@mui/icons-material/NotificationsOutlined';
import { AnalyticsOutlined } from "@mui/icons-material";

const SidebarMenuMain = () => {
  // const {userPermisson}=useContext(UserContext);
  const userPermisson = JSON.parse(sessionStorage.getItem("userPermisson"));
  const intl = useIntl();

  return (
    <>
      <SidebarMenuItem
        to="/dashboard"
        icon={<WidgetsIcon style={{ color: "orange", fontSize: "25px" }} />}
        title={intl.formatMessage({ id: "MENU.DASHBOARD" })}
        fontIcon="bi-app-indicator"
      />

<SidebarMenuItem
        to="/vendors"
        icon={<PeopleIcon style={{ color: "orange", fontSize: "25px" }} />}
        title="B2B Users"
        fontIcon="bi-layers"
      />

<SidebarMenuItem
        to="/b2b_orders"
        icon={
          <ShoppingCartIcon style={{ color: "orange", fontSize: "25px" }} />
        }
        title="B2B Orders"
        fontIcon="bi-layers"
      />

        <SidebarMenuItem
        to="/users"
        icon={
          <AccountCircleIcon style={{ color: "orange", fontSize: "25px" }} />
        }
        title="B2C Users"
        fontIcon="bi-layers"
      />
        <SidebarMenuItem
        to="/orders"
        icon={
          <ShoppingCartIcon style={{ color: "orange", fontSize: "25px" }} />
        }
        title="B2C Orders"
        fontIcon="bi-layers"
      />


      

<SidebarMenuItem
        to="/categories"
        icon={<CategoryIcon style={{ color: "orange", fontSize: "25px" }} />}
        title="Categories"
        fontIcon="bi-layers"
      />

      <SidebarMenuItem
        to="/rates"
        icon={<LocalAtmIcon style={{ color: "orange", fontSize: "25px" }} />}
        title="Rates"
        fontIcon="bi-layers"
      />

    
     

    

      

      
       <SidebarMenuItem
        to="/mandi-rates"
        icon={
          <AnalyticsOutlined style={{ color: "orange", fontSize: "25px" }} />
        }
        title="Master Mandi "
        fontIcon="bi-layers"
      />
      <SidebarMenuItem
        to="/market-rates"
        icon={
          <AnalyticsOutlined style={{ color: "orange", fontSize: "25px" }} />
        }
        title="Market Rates"
        fontIcon="bi-layers"
      />

<SidebarMenuItem
        to="/daily-rates"
        icon={
          <AnalyticsOutlined style={{ color: "orange", fontSize: "25px" }} />
        }
        title="Daily Rates"
        fontIcon="bi-layers"
      />

<SidebarMenuItem
        to="/plans"
        icon={<PaymentsIcon style={{ color: "orange", fontSize: "25px" }} />}
        title="Plans"
        fontIcon="bi-layers"
      />

<SidebarMenuItem
        to="/memberships"
        icon={<PaymentsIcon style={{ color: "orange", fontSize: "25px" }} />}
        title="Memberships"
        fontIcon="bi-layers"
      />

<SidebarMenuItem
        to="/app-settings"
        icon={<ManageAccountsIcon style={{ color: "orange", fontSize: "25px" }} />}
        title="App Settings"
        fontIcon="bi-layers"
      />

      <SidebarMenuItem
        to="/sales"
        icon={
          <MonetizationOnIcon style={{ color: "orange", fontSize: "25px" }} />
        }
        title="Enquiry"
        fontIcon="bi-layers"
      />

     



      <SidebarMenuItem
        to="/accounts"
        icon={
          <ManageAccountsIcon style={{ color: "orange", fontSize: "25px" }} />
        }
        title="Accounts"
        fontIcon="bi-layers"
      />

<SidebarMenuItem
        to="/notification"
        icon={
          <NotificationsOutlined style={{ color: "orange", fontSize: "25px" }} />
        }
        title="Notification "
        fontIcon="bi-layers"
      />





    </>
  );
};

export { SidebarMenuMain };
