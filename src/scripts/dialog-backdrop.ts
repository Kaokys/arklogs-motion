export function dismissOnBackdrop(dialog: HTMLDialogElement) {
  const isBackdrop = (event: MouseEvent) => {
    if (event.target !== dialog) return false;
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX >= bounds.right ||
      event.clientY < bounds.top || event.clientY >= bounds.bottom;
  };

  let pressedBackdrop = false;
  dialog.onpointerdown = event => {
    pressedBackdrop = event.button === 0 && isBackdrop(event);
  };
  dialog.onpointercancel = () => { pressedBackdrop = false; };
  dialog.onclick = event => {
    if (pressedBackdrop && isBackdrop(event)) dialog.close();
    pressedBackdrop = false;
  };
}
