import { Menu as BaseMenu } from '@base-ui/react/menu';
import type { ComponentProps, ReactNode } from 'react';
export interface MenuContentProps {
    side?: 'top' | 'bottom' | 'left' | 'right';
    align?: 'start' | 'center' | 'end';
    className?: string;
    children?: ReactNode;
}
declare function MenuContent({ side, align, className, children }: MenuContentProps): import("react").JSX.Element;
export interface MenuItemProps extends Omit<ComponentProps<typeof BaseMenu.Item>, 'className'> {
    /** `danger` marks a destructive action such as delete. */
    tone?: 'default' | 'danger';
    className?: string;
}
declare function MenuItem({ tone, className, ...rest }: MenuItemProps): import("react").JSX.Element;
export interface MenuRadioItemProps extends Omit<ComponentProps<typeof BaseMenu.RadioItem>, 'className'> {
    className?: string;
}
declare function MenuRadioItem({ className, children, closeOnClick, ...rest }: MenuRadioItemProps): import("react").JSX.Element;
declare function MenuGroupLabel({ className, ...rest }: Omit<ComponentProps<typeof BaseMenu.GroupLabel>, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
declare function MenuSeparator(): import("react").JSX.Element;
/**
 * A list of actions opened from a button. Arrow keys move, Enter activates, typing jumps to an item.
 * For choosing a value in a form, use `Select`.
 */
export declare const Menu: {
    Root: typeof BaseMenu.Root;
    Trigger: BaseMenu.Trigger;
    Content: typeof MenuContent;
    Item: typeof MenuItem;
    /** One choice among several, such as an assignee or a sort order. Wrap `RadioItem`s and give it `value`. */
    RadioGroup: <Value = any>(props: BaseMenu.RadioGroup.Props<Value>) => React.JSX.Element;
    /** Shows a check when its `value` is the group's value. */
    RadioItem: typeof MenuRadioItem;
    Group: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuGroupProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    GroupLabel: typeof MenuGroupLabel;
    Separator: typeof MenuSeparator;
};
export {};
