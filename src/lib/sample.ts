import { engine } from './engine';

/** The Live Demo and preview mode show a fictional business: said once, beside its details. */
export const SAMPLE_BUSINESS = __BOOKING_DEMO__ || engine.mode === 'preview';
