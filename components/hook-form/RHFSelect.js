"use client";
import PropTypes from "prop-types";
// form
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  FormLabel,
} from "../ui/form";

import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Check, ChevronsUpDown } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../ui/command";
import { cn } from "@/lib/utils";

// ----------------------------------------------------------------------

RHFSelect.propTypes = {
  name: PropTypes.string,
  label: PropTypes.string,
  placeholder: PropTypes.string,
  helperText: PropTypes.node,
  options: PropTypes.array,
  noDataPlaceholder: PropTypes.string,
  validateFunction: PropTypes.func,
  errorValidation: PropTypes.node,
};

export default function RHFSelect({
  name,
  label,
  helperText,
  placeholder,
  options,
  noDataPlaceholder,
  validateFunction,
  errorValidation,
  ...other
}) {
  const { control, setValue } = useFormContext();

  return (
    <FormField
      control={control}
      name={name}
      rules={{ validate: validateFunction }}
      render={({ field, fieldState: { error } }) => (
        <FormItem>
          {label && (
            <FormLabel className="select-none text-sm lg:text-lg">
              {label}
            </FormLabel>
          )}

          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  className={cn(
                    "w-full justify-between rounded-xl h-[45px] 2xl:h-[50px]",
                    !field.value && "text-muted-foreground"
                  )}
                >
                  {field.value.label
                    ? options.find(
                        (option) => option.value === field.value.value
                      )?.label
                    : placeholder}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0">
              <Command>
                <CommandInput placeholder="Search ..." />
                <CommandList>
                  <CommandEmpty>{noDataPlaceholder}.</CommandEmpty>
                  <CommandGroup>
                    {options.map((option) => (
                      <CommandItem
                        value={option}
                        key={option.value}
                        onSelect={() => {
                          setValue(name, option);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            option.value === field.value?.value
                              ? "opacity-100"
                              : "opacity-0"
                          )}
                        />
                        {option.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          {!errorValidation ? <FormMessage /> : errorValidation}
        </FormItem>
      )}
    />
  );
}
