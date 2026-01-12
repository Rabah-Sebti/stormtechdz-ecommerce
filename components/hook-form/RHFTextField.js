import PropTypes from "prop-types";
// form
import { useFormContext, Controller } from "react-hook-form";
// @ui
import { Input } from "../ui/input";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  FormLabel,
} from "../ui/form";

// ----------------------------------------------------------------------

RHFTextField.propTypes = {
  name: PropTypes.string,
  label: PropTypes.string,
  helperText: PropTypes.node,
};

export default function RHFTextField({ name, label, helperText, ...other }) {
  const { control } = useFormContext();

  return (
    <FormField
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormItem>
          {label && (
            <FormLabel className="select-none text-sm lg:text-lg">
              {label}
            </FormLabel>
          )}
          <FormControl>
            <Input
              {...field}
              {...other}
              className="rounded-xl h-[45px] 2xl:h-[50px]"
            />
          </FormControl>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
