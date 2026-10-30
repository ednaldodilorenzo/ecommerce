import {
  useController,
  type FieldValues,
  type FieldPathByValue,
  type UseControllerProps,
} from "react-hook-form";
import { RadioGroup, type RadioGroupProps } from "../ui/RadioGroup";
export type ControlledRadioGroupProps<
  T extends FieldValues,
  N extends FieldPathByValue<T, string>,
> = UseControllerProps<T, N> &
  Omit<
    RadioGroupProps,
    "name" | "value" | "onChange" | "onBlur" | "disabled" | "error"
  > &
  Partial<Pick<RadioGroupProps, "onChange" | "onBlur">>;
export function ControlledRadioGroup<
  T extends FieldValues,
  N extends FieldPathByValue<T, string>,
>({
  name,
  control,
  rules,
  defaultValue,
  shouldUnregister,
  disabled,
  onChange,
  onBlur,
  ...props
}: ControlledRadioGroupProps<T, N>) {
  // Always call the hook. If control is omitted, useController reads FormProvider.
  const { field, fieldState } = useController<T, N>({
    name,
    control,
    rules,
    defaultValue,
    shouldUnregister,
    disabled,
  });
  return (
    <RadioGroup
      {...props}
      {...field}
      value={String(field.value ?? "")}
      onChange={(value) => {
        field.onChange(value);
        onChange?.(value);
      }}
      onBlur={(event) => {
        field.onBlur();
        onBlur?.(event);
      }}
      error={fieldState.error?.message}
    />
  );
}
