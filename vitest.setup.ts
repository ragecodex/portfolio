import '@testing-library/jest-dom/vitest';

// jsdom does not yet model native modal dialogs. Browser tests cover focus behavior.
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
}
