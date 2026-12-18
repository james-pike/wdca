import { createContextId, type Signal } from '@builder.io/qwik';

/** Which service tab is open. The header's Services menu sets it, the
 *  Services section renders it. */
export const ServiceTabContext = createContextId<Signal<number | undefined>>('wd.service-tab');
