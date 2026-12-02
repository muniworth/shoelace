// The `autocorrect` content attribute is an enumerated string ("on", "off", "", or absent; anything but "off" means
// on), but the native `HTMLElement.autocorrect` IDL property is a boolean that reflects it. Form controls that forward
// autocorrect to an internal input expose a boolean property to match the platform, while still leaving it undefined
// when the attribute is absent so the internal input gets no attribute and the browser's default applies.

import type { ComplexAttributeConverter } from 'lit';

/** Converts the host's `autocorrect` attribute to and from the boolean property. */
export const autocorrectConverter: ComplexAttributeConverter<boolean | undefined> = {
  fromAttribute: (value: string | null) => (value === null ? undefined : value !== 'off'),
  toAttribute: (value: boolean | undefined) => autocorrectAttribute(value) ?? null
};

/** The attribute value to forward to an internal input, or `undefined` to omit the attribute. */
export const autocorrectAttribute = (value: boolean | undefined) =>
  value === undefined ? undefined : value ? 'on' : 'off';
