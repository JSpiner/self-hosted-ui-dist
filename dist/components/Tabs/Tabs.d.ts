import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import type { ComponentProps } from 'react';
type WithClassName<T> = Omit<T, 'className'> & {
    className?: string;
};
export interface TabsListProps extends WithClassName<ComponentProps<typeof BaseTabs.List>> {
    /** Tabs share the full width equally, instead of sizing to their labels. */
    fullWidth?: boolean;
    /** `line` is an underlined row across a page; `chip` is a row of chips above a list it filters. */
    variant?: 'line' | 'chip';
}
declare function TabsList({ fullWidth, variant, className, children, ...rest }: TabsListProps): import("react").JSX.Element;
declare function Tab({ className, ...rest }: WithClassName<ComponentProps<typeof BaseTabs.Tab>>): import("react").JSX.Element;
declare function TabPanel({ className, ...rest }: WithClassName<ComponentProps<typeof BaseTabs.Panel>>): import("react").JSX.Element;
/**
 * Switches between views of the same context. Each `Tab` and its `Panel` share a `value`.
 * `Root` takes `value` / `onValueChange`, or `defaultValue`.
 */
export declare const Tabs: {
    Root: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react").TabsRootProps, "ref"> & import("react").RefAttributes<HTMLDivElement>>;
    List: typeof TabsList;
    Tab: typeof Tab;
    Panel: typeof TabPanel;
};
export {};
