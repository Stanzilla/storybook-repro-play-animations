import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import preview from '../.storybook/preview';

const css = '@keyframes fadeSlideIn { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } } .popup { animation: fadeSlideIn 600ms linear forwards; }';

function AnimatedPopup() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <style>{css}</style>
      <button type="button" onClick={() => setOpen(true)}>Open</button>
      {open && <div role="dialog" className="popup">Popup content</div>}
    </div>
  );
}

const meta = preview.meta({ component: AnimatedPopup });

export const MidAnimationDuringPlay = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Open' }));
    const dialog = await canvas.findByRole('dialog');
    const opacity = Number(getComputedStyle(dialog).opacity);
    await expect(opacity).toBe(1);
  },
});
