import { Popover as BasePopover } from '@base-ui/react/popover';
import type { ReactNode } from 'react';
export interface PopoverContentProps {
    title?: ReactNode;
    side?: 'top' | 'bottom' | 'left' | 'right';
    align?: 'start' | 'center' | 'end';
    className?: string;
    children?: ReactNode;
}
declare function PopoverContent({ title, side, align, className, children }: PopoverContentProps): import("react").JSX.Element;
/**
 * A small surface anchored to its trigger, opened by click. Use it for extra detail
 * or a few controls; it can hold interactive content, unlike `Tooltip`.
 */
export declare const Popover: {
    Root: typeof BasePopover.Root;
    Trigger: BasePopover.Trigger;
    Close: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react").PopoverCloseProps, "ref"> & import("react").RefAttributes<HTMLButtonElement>>;
    Content: typeof PopoverContent;
};
export {};
