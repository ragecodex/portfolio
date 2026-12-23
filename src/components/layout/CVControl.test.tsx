import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import CVControl from "./CVControl";

it("previews and downloads the CV, traps focus, and restores the trigger", () => {
  render(<CVControl />);
  const trigger = screen.getByRole("button", { name: "View CV (PDF)" });
  trigger.focus();
  fireEvent.click(trigger);
  const dialog = screen.getByRole("dialog", { name: "Curriculum Vitae" });
  const close = screen.getByRole("button", { name: "Close CV preview" });
  const download = screen.getByRole("link", { name: "Download CV (PDF)" });
  const preview = screen.getByTitle("CV PDF preview");
  expect(preview).toHaveAttribute("src", "/ragib-smajic-cv.pdf");
  expect(download).toHaveAttribute("download");
  close.focus();
  fireEvent.keyDown(close, { key: "Tab", shiftKey: true });
  expect(download).toHaveFocus();
  fireEvent.keyDown(download, { key: "Tab" });
  expect(close).toHaveFocus();
  fireEvent(dialog, new Event("cancel", { bubbles: true, cancelable: true }));
  expect(trigger).toHaveFocus();
  fireEvent.click(trigger);
  fireEvent.click(screen.getByRole("dialog", { name: "Curriculum Vitae" }));
  expect(trigger).toHaveFocus();
  fireEvent.click(trigger);
  fireEvent.click(screen.getByRole("button", { name: "Close CV preview" }));
  expect(trigger).toHaveFocus();
});
