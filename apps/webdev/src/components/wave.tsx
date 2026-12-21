/**
 * A pattern with a wave passing through it, made of 28 plain boxes. global.css decides what
 * the boxes are for each kind (`k`; see WAVE_NAMES): dots riding a wave, echoing rings, a sound
 * trace, sliding rows, a weave, an answered echo, moiré, a ladder of lines, marching
 * chevrons, counter-turning orbits, a helix, a grid of pulsing dots. Only transforms and
 * opacity move, and every loop runs out and back.
 *
 * `mode` says where it sits: by default the upper part of a cell; `strip` a band in the
 * flow; `inline` a short run inside a row; `side` the right-hand part of its box; `fill`
 * the whole box, faint; `rest` whatever room is left at the foot of a column.
 */
const BOXES = Array.from({ length: 28 }, (_, i) => i);
/** Every kind, by number. The gallery at /patterns/ shows them under these names. */
export const WAVE_NAMES = [
  'Field', 'Echo', 'Sound trace', 'Rows', 'Weave', 'Answered echo',
  'Moiré', 'Ladder', 'Chevrons', 'Orbits', 'Helix', 'Pulse grid',
  'Tide', 'Radar', 'Stairs', 'Braid', 'Matrix', 'Stream',
  'Nest', 'Pendulums', 'Zipper', 'Ring', 'Comets', 'Hatch',
];
export const WAVE_KINDS = WAVE_NAMES.length;

export const Wave = ({ k, c = 0, mode }: { k: number; c?: number; mode?: 'strip' | 'inline' | 'side' | 'fill' | 'rest' }) => (
  <div class={['wd-wave', `is-k${k % WAVE_KINDS}`, `is-c${c % 4}`, mode && `wd-wave--${mode}`]} aria-hidden="true">
    {BOXES.map((i) => (
      <i key={i} style={`--i:${i}`} />
    ))}
  </div>
);
