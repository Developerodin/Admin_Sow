import {
  Box,
  Button,
  Card,
  CardContent,
  Tab,
  InputAdornment,
  Tabs,
  Typography,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import PropTypes from "prop-types";
import { createTheme } from "@mui/material/styles";
import { ThemeProvider } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import { InfoCard } from "../../../Components/InfoCard";
import Grid from "@mui/material/Grid";
import { RatesCard } from "../../../Components/RatesCard";
import axios from "axios";
import { Base_url } from "../../Config/BaseUrl";

const orangeTheme = createTheme({
  palette: {
    primary: {
      main: "#EE731B", // Set the main color to your desired shade of orange
    },
  },
});

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}
export const Rates = () => {
  const [value, setValue] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const [CategoriesData, setCategoriesData] = useState([]);
  const [SubCatogryData, setSubCatogryData] = useState({});
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const handleChangetabs = (event, newValue) => {
    setValue(newValue);
  };

  const handleSearch = () => {};
  const handleResetFilter = () => {
    setSearchInput("");
  };

  const filteredRatesCategories = (CategoriesData || []).filter((el) => {
    const q = (searchInput || "").trim().toLowerCase();
    if (!q) return true;
    return [el.name, el.description]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(q));
  });
  const getCategories = async () => {
    try {
      const response = await axios.get(`${Base_url}categories`);
      setCategoriesData(response.data);
      console.log("Categories all", response.data);
      return response.data;
    } catch (error) {
      throw error.response.data;
    }
  };

  const getSubCategoriesByCategoryName = async (categoryName) => {
    try {
      const response = await axios.post(`${Base_url}subcategories/category`, {
        categoryName: categoryName
      });

      console.log("sub category data of selected category ==>", response.data);
      setSubCatogryData((prevData) => ({
        ...prevData,
        [categoryName]: response.data
      }));
    } catch (error) {
      setSubCatogryData((prevData) => ({
        ...prevData,
        [categoryName]: []
      }));
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  useEffect(() => {
    CategoriesData.forEach((category) => {
      getSubCategoriesByCategoryName(category.name);
    });
  }, [CategoriesData]);
  return (
    <Box>
      <Card sx={{ minHeight: "100vh" }}>
        <CardContent maxWidth="lg">
          <Box>
            <Box
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography
                  style={{
                    fontSize: "40px",
                    fontWeight: 600,
                    fontFamily: "sans-serif",
                  }}
                >
                  Rates
                </Typography>
              </Box>
              {/*            

            <Box>
              <Button variant="outlined" style={{backgroundColor:"#FF86041A",color:"#FF8604",borderColor:"#FF8604"}}>Requests</Button>
              <Button variant="contained" style={{marginLeft:"20px",background:"#FF8604"}} startIcon={<AddIcon />} >Add Vendor</Button>
            </Box> */}
            </Box>

            <Box
              sx={{
                borderBottom: 1,
                borderColor: "divider",
                marginTop: "20px",
              }}
            >
              <ThemeProvider theme={orangeTheme}>
                <Tabs
                  value={value}
                  onChange={handleChangetabs}
                  aria-label="basic tabs example"
                  textColor="primary"
                  indicatorColor="primary"
                >
                  <Tab
                    label="Retail Rates"
                    {...a11yProps(0)}
                    style={{
                      fontSize: "16px",
                      fontWeight: 600,
                      color: `${value === 0 ? "#EE731B" : "#555555"}`,
                      marginRight: "10px",
                      borderRadius: "10px",
                      marginBottom: "10px",
                    }}
                  />
                </Tabs>
              </ThemeProvider>
            </Box>

            <Box
              sx={{
                display: "flex",
                marginTop: "20px",
                justifyContent: "left",
                alignItems: "center",
              }}
            >
              {/* <TextField fullWidth label="Search" /> */}

              <TextField
                label="Search"
                id="outlined-start-adornment"
                size="small"
                sx={{ m: 1, width: "250px" }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />

              <Button
                variant="contained"
                style={{
                  marginLeft: "20px",
                  background: "black",
                  height: "33px",
                }}
                startIcon={<FilterListIcon />}
              >
                A-Z
              </Button>
            </Box>
          </Box>

          <Box
            sx={{
              width: "100%",
              marginTop: "20px",
              height: "100%",
              overflow: "auto",
            }}
          >
            <CustomTabPanel value={value} index={0}>
       

       <Grid container spacing={3}>
        {
          SubCatogryData && Object.entries(SubCatogryData)
            .filter(([category]) => {
              const q = (searchInput || "").trim().toLowerCase();
              if (!q) return true;
              // Prefer categories matching search; also keep if any subcategory matches later
              return (
                filteredRatesCategories.some((c) => c.name === category) ||
                String(category).toLowerCase().includes(q)
              );
            })
            .map(([category, subCategories]) => (
            (subCategories || [])
              .filter((el) => {
                const q = (searchInput || "").trim().toLowerCase();
                if (!q) return true;
                return [el.name, el.description, category]
                  .filter(Boolean)
                  .some((v) => String(v).toLowerCase().includes(q));
              })
              .map((el, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={`${category}-${index}`}>
                <RatesCard Data={el} />
              </Grid>
            ))
          ))
        }
             

            </Grid>
      
    </CustomTabPanel>

            {/* <CustomTabPanel value={value} index={1}>
        Item Two
      </CustomTabPanel>

      <CustomTabPanel value={value} index={2}>
        Item Three
      </CustomTabPanel>

      <CustomTabPanel value={value} index={3}>
        Item four
      </CustomTabPanel> */}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};
