import React, { useState } from "react";
import {
  Box,
  TextField,
  InputAdornment,
  Checkbox,
  Avatar,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MapIcon from "@mui/icons-material/Map";

const CfaDivision = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Sample data
  const suppliers = [
    {
      id: 1,
      name: "Hyderabad Malakpet 3833",
      mobile: "+91 6782349160",
      backgroundColor: "#FFEB3B", // yellow
    },
    {
      id: 2,
      name: "Hyderabad Dilsukhnagar 2022",
      mobile: "+91 7893541123",
      backgroundColor: "#4CAF50", // green
    },
    {
      id: 3,
      name: "Hyderabad Ammerpet 4034",
      mobile: "+91 9876543210",
      backgroundColor: "#2196F3", // blue
    },
  ];

  // Filter suppliers based on the search term
  const filteredSuppliers = suppliers.filter((supplier) =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ p: 2, width: 400 }}>
      {/* Search Input */}
      <TextField
        variant="outlined"
        fullWidth
        placeholder="Search..."
        onChange={(e) => setSearchTerm(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      {/* Supplier List */}
      <List>
        {filteredSuppliers.map((supplier) => (
          <ListItem
            key={supplier.id}
            sx={{ alignItems: "flex-start", mb: 1, borderBottom: "1px solid #ddd" }}
          >
            {/* Checkbox */}
            <Checkbox edge="start" />

            {/* Avatar */}
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: supplier.backgroundColor }}>
                <MapIcon />
              </Avatar>
            </ListItemAvatar>

            {/* Supplier Details */}
            <ListItemText
              primary={
                <Typography variant="subtitle1" fontWeight="bold">
                  {supplier.name}
                </Typography>
              }
              secondary={
                <Typography variant="body2" color="text.secondary">
                  {supplier.mobile}
                </Typography>
              }
            />

            {/* Optional actions */}
            <ListItemSecondaryAction>
              <IconButton>
                <MapIcon />
              </IconButton>
            </ListItemSecondaryAction>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default CfaDivision;
