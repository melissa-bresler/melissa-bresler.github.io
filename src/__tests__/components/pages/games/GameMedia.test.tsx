import { fireEvent, render, screen, within } from "@testing-library/react";
import GameMedia from "../../../../components/pages/games/GameMedia";
import { TestGameDTO1 } from "../../../utils/apiConstants";

const swiper = vi.hoisted(() => ({
  realIndex: 1,
  autoplay: { start: vi.fn(), stop: vi.fn() },
  slideToLoop: vi.fn(),
}));

vi.mock("../../../../components/pages/games/ImageSwiper", () => ({
  default: ({ onSwiper }: { onSwiper: (instance: typeof swiper) => void }) => {
    onSwiper(swiper);
    return null;
  },
}));

function open(images: string[]) {
  render(
    <GameMedia game={TestGameDTO1} media={{ artwork: "art.png", images }} />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Full screen" }));
  return screen.getByRole("dialog");
}

test("opens on the active slide, wraps and resumes at the chosen screenshot", () => {
  const dialog = open(["a.png", "b.png"]);
  const viewer = within(dialog);
  expect(swiper.autoplay.stop).toHaveBeenCalled();
  expect(viewer.getByRole("img")).toHaveAttribute("src", "b.png");
  fireEvent.click(viewer.getByLabelText("Next screenshot"));
  expect(viewer.getByRole("img")).toHaveAttribute("src", "a.png");
  fireEvent.click(viewer.getByLabelText("Previous screenshot"));
  expect(viewer.getByRole("img")).toHaveAttribute("src", "b.png");
  fireEvent.keyDown(dialog, { key: "ArrowLeft" });
  fireEvent.keyDown(dialog, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(swiper.slideToLoop).toHaveBeenCalledWith(0, 0);
  expect(swiper.autoplay.start).toHaveBeenCalled();
});

test("supports swiping and closing with the close button", () => {
  const viewer = within(open(["a.png", "b.png", "c.png"]));
  const img = viewer.getByRole("img");
  fireEvent.touchStart(img, { touches: [{ clientX: 220 }] });
  fireEvent.touchEnd(img, { changedTouches: [{ clientX: 40 }] });
  expect(img).toHaveAttribute("src", "c.png");
  fireEvent.click(viewer.getByLabelText("Close viewer"));
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("shows artwork without navigation and closes on backdrop click", () => {
  const dialog = open([]);
  const img = within(dialog).getByRole("img");
  expect(img).toHaveAttribute("src", "art.png");
  expect(within(dialog).getAllByRole("button")).toHaveLength(1);
  fireEvent.click(img);
  expect(dialog).toBeInTheDocument();
  fireEvent.click(dialog);
  expect(screen.queryByRole("dialog")).toBeNull();
});
