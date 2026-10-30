// @vitest-environment jsdom
import { afterEach, describe, it, expect, vi } from "vitest";
import { render, screen, cleanup, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactValues } from "./contactSchema";
import { ControlledInput } from "../../components/forms/ControlledInput";
import { ControlledCheckbox } from "../../components/forms/ControlledCheckbox";
function ContactSchemaForm({
  onSubmit,
}: {
  onSubmit: (values: ContactValues) => void;
}) {
  const { control, handleSubmit, reset } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      country: "BR",
      size: "M",
      marketing: false,
    },
    mode: "onTouched",
  });
  return (
    <form noValidate onSubmit={handleSubmit((values) => onSubmit(values))}>
      <ControlledInput
        control={control}
        name="name"
        id="schema-name"
        label="Name"
      />
      <ControlledInput
        control={control}
        name="email"
        id="schema-email"
        label="Email"
      />
      <ControlledCheckbox
        control={control}
        name="marketing"
        id="schema-marketing"
        label="News"
      />
      <button type="submit">Submit</button>
      <button type="button" onClick={() => reset()}>
        Reset
      </button>
    </form>
  );
}
afterEach(cleanup);
describe("Zod resolver with useController", () => {
  it("maps schema errors to fields and focuses the first invalid field", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ContactSchemaForm onSubmit={onSubmit} />);
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findAllByRole("alert")).toHaveLength(2);
    expect(screen.getByLabelText("Name").getAttribute("aria-invalid")).toBe(
      "true",
    );
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByLabelText("Name")),
    );
    expect(onSubmit).not.toHaveBeenCalled();
  });
  it("submits schema-normalized strings with a boolean preference", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ContactSchemaForm onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText("Name"), "  Alex Morgan  ");
    await user.type(screen.getByLabelText("Email"), "  shopper@example.com  ");
    await user.click(screen.getByLabelText("News"));
    await user.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        name: "Alex Morgan",
        email: "shopper@example.com",
        country: "BR",
        size: "M",
        marketing: true,
      }),
    );
  });
  it("resets controlled values and errors after schema validation", async () => {
    const user = userEvent.setup();
    render(<ContactSchemaForm onSubmit={vi.fn()} />);
    await user.type(screen.getByLabelText("Name"), "A");
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findAllByRole("alert")).toHaveLength(2);
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect((screen.getByLabelText("Name") as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText("News") as HTMLInputElement).checked).toBe(
      false,
    );
    expect(screen.queryAllByRole("alert")).toHaveLength(0);
  });
});
