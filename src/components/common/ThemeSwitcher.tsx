import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { useThemeContext } from "../../app/theme/useThemeContext";
import type { ThemePreference } from "../../app/theme/ThemeContext";

const ThemeSwitcher = () => {
  const { preference, setPreference } = useThemeContext();

  return (
    <FormControl size="small" sx={{ minWidth: 130 }}>
      <InputLabel id="theme-select-label">Theme</InputLabel>

      <Select<ThemePreference>
        labelId="theme-select-label"
        value={preference}
        label="Theme"
        onChange={(event) => setPreference(event.target.value)}
      >
        <MenuItem value="light">Light</MenuItem>
        <MenuItem value="dark">Dark</MenuItem>
        <MenuItem value="system">System</MenuItem>
      </Select>
    </FormControl>
  );
};

export default ThemeSwitcher;
