import type { ReactNode } from 'react';
export interface SectionHeaderProps {
    title: ReactNode;
    description?: ReactNode;
    /** A small action on the right, usually a `TextButton` such as "전체 보기". */
    action?: ReactNode;
    /** Heading level for the document outline. The look does not change. */
    as?: 'h2' | 'h3' | 'h4';
    className?: string;
}
/** The title of a section of a screen, above a list or a group of cards. */
export declare function SectionHeader({ title, description, action, as: Heading, className }: SectionHeaderProps): import("react").JSX.Element;
