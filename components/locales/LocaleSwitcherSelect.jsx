"use client";
import { CheckIcon, LanguagesIcon } from "lucide-react";
import * as Select from "@radix-ui/react-select";
import clsx from "clsx";
import { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { usePathname } from "@/navigation";
import Cookies from "js-cookie";

export default function LocaleSwitcherSelect({
  defaultValue,
  items,
  label,
  selectedlabel,
}) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  function onChange(value) {
    const locale = value;
    startTransition(() => {
      const newPath = `/${locale}${pathname}?${searchParams.toString()}`;
      router.replace(newPath);
      Cookies.set("NEXT_LOCALE", locale, { expires: 365 }); // Set the cookie to expire in 365 days
    });
  }

  return (
    <div className="relative z-50">
      <Select.Root defaultValue={defaultValue} onValueChange={onChange}>
        <Select.Trigger
          aria-label={label}
          className={clsx(
            "group rounded-sm p-2 transition-colors focus:outline-none text-[#FFFFFF] hover:text-primary",
            isPending && "pointer-events-none opacity-60"
          )}
        >
          {selectedlabel}
        </Select.Trigger>
        <Select.Portal>
          <Select.Content
            align="end"
            className="min-w-[8rem] z-50 overflow-hidden rounded-sm bg-white py-1 shadow-md"
            position="popper"
          >
            <Select.Viewport>
              {items.map((item) => (
                <Select.Item
                  key={item.value}
                  className="flex cursor-default items-center px-3 py-2 text-base data-[highlighted]:bg-slate-100"
                  value={item.value}
                >
                  <div className="mr-2 w-[1rem]">
                    {item.value === defaultValue && (
                      <CheckIcon className="h-5 w-5 text-slate-600" />
                    )}
                  </div>
                  <span className="text-slate-900">{item.label}</span>
                </Select.Item>
              ))}
            </Select.Viewport>
            <Select.Arrow className="fill-white text-white" />
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
