import type { ComponentPropsWithoutRef } from "react";
import {
  useController,
  type FieldValues,
  type FieldPathByValue,
  type UseControllerProps,
} from "react-hook-form";
import { Input } from "../ui/Input";
export type ControlledInputProps<
  T extends FieldValues,
  N extends FieldPathByValue<T, string>,
> = UseControllerProps<T, N> &
  Omit<
    ComponentPropsWithoutRef<typeof Input>,
    | "name"
    | "value"
    | "defaultValue"
    | "onChange"
    | "onBlur"
    | "disabled"
    | "error"
  > &
  Partial<Pick<ComponentPropsWithoutRef<typeof Input>, "onChange" | "onBlur">>;
export function ControlledInput<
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
}: ControlledInputProps<T, N>) {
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
    <Input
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
