import type { ComponentPropsWithRef } from 'react';
export interface TableProps extends ComponentPropsWithRef<'table'> {
    density?: 'normal' | 'compact';
    /** Rows react to the pointer. Set it when pressing a row opens it; the row still needs its own link or handler. */
    interactive?: boolean;
}
/**
 * Styles a native table. Write ordinary `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` inside.
 * Put `data-align="end"` on number columns and `aria-selected` on the row a side panel shows. Wide tables scroll sideways instead of breaking the page.
 */
export declare function Table({ density, interactive, className, ...rest }: TableProps): import("react").JSX.Element;
