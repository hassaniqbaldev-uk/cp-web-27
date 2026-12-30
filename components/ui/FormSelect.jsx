"use client";

import { Select } from "@base-ui/react/select";
import { ChevronDown } from "lucide-react";
import { HiOutlineCheck } from "react-icons/hi2";

// Dropdown for the light forms, styled like the other fields instead of the
// browser's own list. Sends its value with the form under `name`, like a
// <select>. options: [{ value, label }].
const FormSelect = ({
  id,
  name,
  options,
  placeholder,
  required = false,
  className = "",
}) => {
  const items = Object.fromEntries(
    options.map(({ value, label }) => [value, label]),
  );

  return (
    <Select.Root name={name} required={required} items={items} modal={false}>
      <Select.Trigger
        id={id}
        className={`group flex w-full cursor-pointer items-center justify-between gap-[16px] rounded-[10px] border border-black/15 bg-white py-[18px] pr-[20px] pl-[20px] text-left text-[18px] tracking-[-0.02em] text-black focus:border-black focus:outline-none data-[popup-open]:border-black ${className}`}
      >
        <Select.Value
          placeholder={placeholder}
          className="min-w-0 truncate data-[placeholder]:text-text-body/60"
        />

        <Select.Icon className="shrink-0 transition-transform duration-300 group-data-[popup-open]:rotate-180">
          <ChevronDown size={20} strokeWidth={2} className="text-black" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner
          sideOffset={8}
          alignItemWithTrigger={false}
          className="z-[120] outline-none"
        >
          <Select.Popup
            data-lenis-prevent
            className="max-h-[min(320px,var(--available-height))] w-[var(--anchor-width)] origin-[var(--transform-origin)] overflow-y-auto overscroll-contain rounded-[10px] border border-black/15 bg-white p-[6px] shadow-[0_16px_40px_rgba(0,0,0,0.12)] transition-[opacity,transform] duration-200 data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0"
          >
            <Select.List>
              {options.map(({ value, label }) => (
                <Select.Item
                  key={value}
                  value={value}
                  className="flex cursor-pointer items-center justify-between gap-[12px] rounded-[8px] px-[14px] py-[12px] text-[18px] tracking-[-0.02em] text-black outline-none select-none data-[highlighted]:bg-black/5 data-[selected]:font-bold"
                >
                  <Select.ItemText>{label}</Select.ItemText>

                  <Select.ItemIndicator className="shrink-0">
                    <HiOutlineCheck className="text-dark-pink size-[18px]" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
};

export default FormSelect;
