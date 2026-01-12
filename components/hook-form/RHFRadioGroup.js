import PropTypes from "prop-types";
// form
import { useFormContext, Controller } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../components/ui/form";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { getLangDir } from "rtl-detect";
import { useLocale } from "next-intl";
// ----------------------------------------------------------------------

RHFRadioGroup.propTypes = {
  name: PropTypes.string,
  label: PropTypes.string,
  options: PropTypes.array,
  spacing: PropTypes.number,
  helperText: PropTypes.node,
  disabled: PropTypes.bool,
};

export default function RHFRadioGroup({
  name,
  label,
  options,
  spacing,
  helperText,
  disabled = false,
  ...other
}) {
  const { control } = useFormContext();
  const locale = useLocale();
  const dir = getLangDir(locale);

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-3">
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            <RadioGroup
              onValueChange={field.onChange}
              defaultValue={field.value}
              className="flex flex-col space-y-1"
              dir={dir}
            >
              {options.map((option, index) => (
                <FormItem
                  key={index}
                  className="flex items-center gap-3 space-y-0"
                >
                  <FormControl>
                    <RadioGroupItem value={option.value} />
                  </FormControl>
                  <FormLabel className="font-normal">{option.label}</FormLabel>
                </FormItem>
              ))}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
