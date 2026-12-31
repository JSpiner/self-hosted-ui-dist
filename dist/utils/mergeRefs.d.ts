import type { Ref, RefCallback } from 'react';
/** Combines several refs into one callback ref. */
export declare function mergeRefs<T>(...refs: Array<Ref<T> | undefined>): RefCallback<T>;
