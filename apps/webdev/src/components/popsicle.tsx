import { component$ } from '@builder.io/qwik';

/**
 * The red, white and blue rocket ice pop from the freezer aisle of the
 * nineties, in the brand's three colours. Decorative; it melts a little.
 */
export const Popsicle = component$<{ class?: string }>((props) => {
  return (
    <svg viewBox="0 0 64 156" class={['wd-pop', props.class]} aria-hidden="true">
      {/* stick */}
      <rect class="wd-pop__stick" x="26" y="118" width="12" height="36" rx="5" />
      <path class="wd-pop__stickshade" d="M26 124h12v6H26z" />
      <g class="wd-pop__ice">
        {/* red tip */}
        <path class="wd-pop__red" d="M32 3C24 12 17 28 16 48h32C47 28 40 12 32 3z" />
        {/* white middle, a step wider */}
        <path class="wd-pop__white" d="M11 52a4 4 0 014-4h34a4 4 0 014 4v36H11z" />
        {/* blue base, wider again */}
        <path class="wd-pop__blue" d="M7 92a4 4 0 014-4h42a4 4 0 014 4v24a8 8 0 01-8 8H15a8 8 0 01-8-8z" />
        {/* moulded ridges: a shaded flank and two grooves on every tier */}
        <path class="wd-pop__shade" d="M40 12.5C44.5 22 47.5 34 48 48h-8zM43 48h6a4 4 0 014 4v36H43zM46 88h7a4 4 0 014 4v24a8 8 0 01-8 8h-3z" />
        <path class="wd-pop__groove" d="M27 16v32M37 16v32M24 52v36M40 52v36M22 92v32M42 92v32" />
        {/* shine */}
        <path class="wd-pop__shine" d="M22 26c1.5-6 3.5-10 5.5-13M16 56v26M12.5 96v18" />
        {/* webdev.ca up the side: web on the blue, dev on the white, .ca on the red */}
        <text class="wd-pop__word" transform="translate(32 106) rotate(-90)" dy="0.36em">web</text>
        <text class="wd-pop__word wd-pop__word--dev" transform="translate(32 68) rotate(-90)" dy="0.36em">dev</text>
        <text class="wd-pop__word" transform="translate(32 31) rotate(-90)" dy="0.36em">.ca</text>
      </g>
      {/* melt */}
      <path class="wd-pop__drip" d="M12 123c0 0-3.5 5-3.5 7.5a3.5 3.5 0 007 0C15.5 128 12 123 12 123z" />
    </svg>
  );
});
