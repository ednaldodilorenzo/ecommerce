// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm, FormProvider } from "react-hook-form";
import { ControlledInput } from "./ControlledInput";
import { ControlledSelect } from "./ControlledSelect";
import { ControlledCheckbox } from "./ControlledCheckbox";
import { ControlledRadioGroup } from "./ControlledRadioGroup";
type Values = {
  name: string;
  country: string;
  size: string;
  marketing: boolean;
};
function ControlledFieldsHarness({
  onSubmit,
  contextControl = false,
  onFieldChange,
  onFieldBlur,
}: {
  onSubmit: (values: Values) => void;
  contextControl?: boolean;
  onFieldChange?: (name: keyof Values, value: string | boolean) => void;
  onFieldBlur?: (name: keyof Values) => void;
}) {
  const methods = useForm<Values>({
    defaultValues: { name: "", country: "BR", size: "M", marketing: false },
    mode: "onTouched",
  });
  const {
    control,
    handleSubmit,
    reset,
    setError,
    setFocus,
    formState: { isDirty, touchedFields },
  } = methods;
  return (
    <FormProvider {...methods}>
      <form noValidate onSubmit={handleSubmit((values) => onSubmit(values))}>
        <ControlledInput
          control={contextControl ? undefined : control}
          name="name"
          onChange={(event) => onFieldChange?.("name", event.target.value)}
          onBlur={() => onFieldBlur?.("name")}
          id="test-name"
          label="Name"
          rules={{ required: "Name is required." }}
        />
        <ControlledSelect
          control={contextControl ? undefined : control}
          name="country"
          onChange={(event) => onFieldChange?.("country", event.target.value)}
          onBlur={() => onFieldBlur?.("country")}
          id="test-country"
          label="Country"
          options={[
            { value: "BR", label: "Brazil" },
            { value: "PT", label: "Portugal" },
          ]}
        />
        <ControlledRadioGroup
          control={contextControl ? undefined : control}
          name="size"
          onChange={(value) => onFieldChange?.("size", value)}
          onBlur={() => onFieldBlur?.("size")}
          id="test-size"
          label="Size"
          options={["S", "M", "L"].map((value) => ({ value, label: value }))}
        />
        <ControlledCheckbox
          control={contextControl ? undefined : control}
          name="marketing"
          onChange={(event) =>
            onFieldChange?.("marketing", event.target.checked)
          }
          onBlur={() => onFieldBlur?.("marketing")}
          id="test-marketing"
          label="News"
        />
        <output aria-label="Form state">
          {JSON.stringify({
            dirty: isDirty,
            nameTouched: !!touchedFields.name,
          })}
        </output>
        <button type="submit">Submit</button>
        <button type="button" onClick={() => reset()}>
          Reset
        </button>
        <button type="button" onClick={() => setFocus("size")}>
          Focus size
        </button>
        <button
          type="button"
          onClick={() =>
            setError(
              "name",
              { type: "server", message: "Name rejected by API." },
              { shouldFocus: true },
            )
          }
        >
          API error
        </button>
      </form>
    </FormProvider>
  );
}
afterEach(cleanup);
describe("useController form components", () => {
  it("renders defaults as controlled values and a real boolean checkbox", () => {
    render(<ControlledFieldsHarness onSubmit={vi.fn()} />);
    expect((screen.getByLabelText("Name") as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText("Country") as HTMLSelectElement).value).toBe(
      "BR",
    );
    expect((screen.getByLabelText("M") as HTMLInputElement).checked).toBe(true);
    expect((screen.getByLabelText("News") as HTMLInputElement).checked).toBe(
      false,
    );
    expect(screen.getByLabelText("Form state").textContent).toContain(
      '"dirty":false',
    );
  });
  it("submits updates from text, select, radio and checkbox without duplicate registration", async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    render(<ControlledFieldsHarness onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText("Name"), "Alex");
    await user.selectOptions(screen.getByLabelText("Country"), "PT");
    await user.click(screen.getByLabelText("L"));
    await user.click(screen.getByLabelText("News"));
    await user.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        name: "Alex",
        country: "PT",
        size: "L",
        marketing: true,
      }),
    );
    await user.click(screen.getByLabelText("News"));
    await user.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() =>
      expect(onSubmit).toHaveBeenLastCalledWith({
        name: "Alex",
        country: "PT",
        size: "L",
        marketing: false,
      }),
    );
  });
  it("reports blur, shows accessible validation and focuses the invalid input", async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    render(<ControlledFieldsHarness onSubmit={onSubmit} />);
    const name = screen.getByLabelText("Name");
    await user.click(name);
    await user.tab();
    expect((await screen.findByRole("alert")).textContent).toBe(
      "Name is required.",
    );
    expect(name.getAttribute("aria-invalid")).toBe("true");
    expect(name.getAttribute("aria-describedby")).toBe("test-name-error");
    expect(screen.getByLabelText("Form state").textContent).toContain(
      '"nameTouched":true',
    );
    await user.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(document.activeElement).toBe(name));
    expect(onSubmit).not.toHaveBeenCalled();
  });
  it("resets controlled values and forwards radio focus to the selected option", async () => {
    const user = userEvent.setup();
    render(<ControlledFieldsHarness onSubmit={vi.fn()} />);
    await user.type(screen.getByLabelText("Name"), "Alex");
    await user.selectOptions(screen.getByLabelText("Country"), "PT");
    await user.click(screen.getByLabelText("L"));
    await user.click(screen.getByLabelText("News"));
    await user.click(screen.getByRole("button", { name: "Focus size" }));
    expect(document.activeElement).toBe(screen.getByLabelText("L"));
    await user.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() =>
      expect(screen.getByLabelText("Form state").textContent).toContain(
        '"dirty":false',
      ),
    );
    expect((screen.getByLabelText("Name") as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText("Country") as HTMLSelectElement).value).toBe(
      "BR",
    );
    expect((screen.getByLabelText("M") as HTMLInputElement).checked).toBe(true);
    expect((screen.getByLabelText("News") as HTMLInputElement).checked).toBe(
      false,
    );
  });
  it("displays action/API errors and supports programmatic field focus", async () => {
    const user = userEvent.setup();
    render(<ControlledFieldsHarness onSubmit={vi.fn()} />);
    await user.click(screen.getByRole("button", { name: "API error" }));
    expect((await screen.findByRole("alert")).textContent).toBe(
      "Name rejected by API.",
    );
    expect(document.activeElement).toBe(screen.getByLabelText("Name"));
  });
  it("composes external callbacks without disconnecting RHF updates or blur state", async () => {
    const onSubmit = vi.fn();
    const onFieldChange = vi.fn();
    const onFieldBlur = vi.fn();
    const user = userEvent.setup();
    render(
      <ControlledFieldsHarness
        onSubmit={onSubmit}
        onFieldChange={onFieldChange}
        onFieldBlur={onFieldBlur}
      />,
    );
    await user.type(screen.getByLabelText("Name"), "A");
    await user.selectOptions(screen.getByLabelText("Country"), "PT");
    await user.click(screen.getByLabelText("L"));
    await user.click(screen.getByLabelText("News"));
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(onFieldChange).toHaveBeenCalledWith("name", "A");
    expect(onFieldChange).toHaveBeenCalledWith("country", "PT");
    expect(onFieldChange).toHaveBeenCalledWith("size", "L");
    expect(onFieldChange).toHaveBeenCalledWith("marketing", true);
    expect(onFieldBlur).toHaveBeenCalledWith("name");
    expect(onFieldBlur).toHaveBeenCalledWith("country");
    expect(onFieldBlur).toHaveBeenCalledWith("marketing");
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        name: "A",
        country: "PT",
        size: "L",
        marketing: true,
      }),
    );
    expect(screen.getByLabelText("Form state").textContent).toContain(
      '"nameTouched":true',
    );
  });
  it("supports FormProvider when control is omitted and preserves state when its source changes", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const { rerender } = render(
      <ControlledFieldsHarness onSubmit={onSubmit} />,
    );
    await user.type(screen.getByLabelText("Name"), "Alex");
    rerender(<ControlledFieldsHarness onSubmit={onSubmit} contextControl />);
    expect((screen.getByLabelText("Name") as HTMLInputElement).value).toBe(
      "Alex",
    );
    await user.click(screen.getByLabelText("News"));
    await user.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        name: "Alex",
        country: "BR",
        size: "M",
        marketing: true,
      }),
    );
  });
});
