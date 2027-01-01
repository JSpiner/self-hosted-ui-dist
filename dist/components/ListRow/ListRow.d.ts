import type { AriaAttributes, MouseEventHandler, ReactNode } from 'react';
export interface ListRowProps extends AriaAttributes {
    title: ReactNode;
    description?: ReactNode;
    /** Before the text: an icon, avatar or thumbnail. */
    leading?: ReactNode;
    /** After the text: a value, badge or control such as a `Switch`. */
    trailing?: ReactNode;
    /** Makes the row a link. */
    href?: string;
    /** Makes the row a button. Do not combine with an interactive `trailing`. */
    onClick?: MouseEventHandler<HTMLElement>;
    /** Shows a chevron. On by default for rows with `href` or `onClick`. */
    chevron?: boolean;
    disabled?: boolean;
    id?: string;
    className?: string;
}
/** One row of a list: settings, menus, search results. Stack rows directly, with a `Divider` if needed. */
export declare function ListRow({ title, description, leading, trailing, href, onClick, chevron, disabled, className, ...rest }: ListRowProps): import("react").JSX.Element;
