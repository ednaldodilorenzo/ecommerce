import {
  useController,
  type FieldValues,
  type FieldPathByValue,
  type UseControllerProps,
} from "react-hook-form";
import { Checkbox, type CheckboxProps } from "../ui/Checkbox";
export type ControlledCheckboxProps<
  T extends FieldValues,
  N extends FieldPathByValue<T, boolean>,
> = UseControllerProps<T, N> &
  Omit<
    CheckboxProps,
    | "name"
    | "value"
    | "defaultValue"
    | "onChange"
    | "onBlur"
    | "checked"
    | "defaultChecked"
    | "disabled"
    | "error"
  > &
  Partial<Pick<CheckboxProps, "onChange" | "onBlur">>;
export function ControlledCheckbox<
  T extends FieldValues,
  N extends FieldPathByValue<T, boolean>,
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
}: ControlledCheckboxProps<T, N>) {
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
    <Checkbox
      {...props}
      name={field.name}
      ref={field.ref}
      checked={Boolean(field.value)}
      onChange={(event) => {
        field.onChange(event.target.checked);
        onChange?.(event);
      }}
      onBlur={(event) => {
        field.onBlur();
        onBlur?.(event);
      }}
      disabled={field.disabled}
      error={fieldState.error?.message}
    />
  );
}
