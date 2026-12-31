import type { ComponentPropsWithRef } from 'react';
export interface TableProps extends ComponentPropsWithRef<'table'> {
    density?: 'normal' | 'compact';
}
/**
 * Styles a native table. Write ordinary `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` inside.
 * Put `data-align="end"` on number columns. Wide tables scroll sideways instead of breaking the page.
 */
export declare function Table({ density, className, ...rest }: TableProps): import("react").JSX.Element;
