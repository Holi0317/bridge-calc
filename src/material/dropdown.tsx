import * as React from "react";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import FormHelperText from "@mui/material/FormHelperText";
import { cuid } from "../utils";
import classes from "./dropdown.module.css";

export interface IDropdownSource<T extends number | string> {
  value: T;
  label: string;
  disabled?: boolean;
}

export interface IDropdownProps<T extends number | string> {
  source: IDropdownSource<T>[];
  label: string;
  error?: string;
  value: T;
  disabled?: boolean;
  className?: string;
  onChange(value: T): void;
}

export class Dropdown<
  SourceType extends number | string,
> extends React.Component<IDropdownProps<SourceType>> {
  private readonly _uid: string;

  constructor(props: IDropdownProps<SourceType>) {
    super(props);
    this._uid = cuid();
  }

  public render() {
    const { source, label, error, ...rest } = this.props;
    return (
      <FormControl error={error != null} margin="normal">
        <InputLabel htmlFor={this._uid}>{label}</InputLabel>
        <Select
          {...rest}
          // Required for the outlined notch: carves a gap in the border for
          // the floating label (MUI v5+ removed the implicit context path).
          label={label}
          inputProps={{ name: label, id: this._uid }}
          classes={{
            root: classes.dropdownRoot,
            select: classes.dropdownSelectMenu,
          }}
          onChange={this.handleChange}
        >
          {source.map((item) => (
            <MenuItem
              key={item.label}
              value={item.value}
              disabled={item.disabled}
            >
              {item.label}
            </MenuItem>
          ))}
        </Select>
        {error != null && <FormHelperText>{error}</FormHelperText>}
      </FormControl>
    );
  }

  private handleChange = (event: any) => {
    this.props.onChange(event.target.value);
  };
}
