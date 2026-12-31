import type { ComponentPropsWithRef, ReactNode } from 'react';
export interface TextButtonProps extends ComponentPropsWithRef<'button'> {
    color?: 'primary' | 'neutral' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    underline?: boolean;
    leading?: ReactNode;
    trailing?: ReactNode;
}
/** A low-emphasis action that reads as text: "더 보기", "취소", inline links to actions. */
export declare function TextButton({ color, size, underline, leading, trailing, className, children, type, ...rest }: TextButtonProps): import("react").JSX.Element;
