import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import CustomButton from "../../components/CustomButton";

describe("CustomButton", () => {
  test("defaults to a medium primary button that does not submit forms", () => {
    render(<CustomButton>Drop</CustomButton>);

    const button = screen.getByRole("button", { name: "Drop" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("bg-arcade-yellow", "text-base");
  });

  test("applies the small size and secondary outline", () => {
    render(
      <CustomButton variant="secondary" size="sm">
        Reset
      </CustomButton>,
    );

    const button = screen.getByRole("button", { name: "Reset" });
    expect(button).toHaveClass("border", "border-gray-500", "text-sm");
    expect(button).not.toHaveClass("border-none");
  });

  test("calls the click handler once per click", () => {
    const onClick = vi.fn();
    render(<CustomButton onClick={onClick}>Drop</CustomButton>);

    fireEvent.click(screen.getByRole("button"));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test("ignores clicks when disabled", () => {
    const onClick = vi.fn();
    render(
      <CustomButton disabled onClick={onClick}>
        Drop
      </CustomButton>,
    );

    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  test("renders a link to the supplied destination", () => {
    render(
      <MemoryRouter>
        <CustomButton to="/about">About</CustomButton>
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/about",
    );
  });

  test("renders a disabled button when navigation is disabled", () => {
    render(
      <MemoryRouter>
        <CustomButton to="/about" disabled>
          About
        </CustomButton>
      </MemoryRouter>,
    );

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "About" })).toBeDisabled();
  });

  test("forwards the pointer events used to start and stop crane movement", () => {
    const onPointerDown = vi.fn();
    const onLostPointerCapture = vi.fn();
    render(
      <CustomButton
        onPointerDown={onPointerDown}
        onLostPointerCapture={onLostPointerCapture}
      >
        Move
      </CustomButton>,
    );

    const button = screen.getByRole("button");
    fireEvent.pointerDown(button);
    fireEvent.lostPointerCapture(button);

    expect(onPointerDown).toHaveBeenCalledTimes(1);
    expect(onLostPointerCapture).toHaveBeenCalledTimes(1);
  });
});
