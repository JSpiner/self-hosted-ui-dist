import { Drawer } from '@base-ui/react/drawer';
import type { ReactNode } from 'react';
export interface BottomSheetContentProps {
    /** Names the sheet for assistive technology. Always required. */
    title: ReactNode;
    description?: ReactNode;
    /** Actions pinned under the body, each taking equal width. */
    footer?: ReactNode;
    className?: string;
    children?: ReactNode;
}
declare function BottomSheetContent({ title, description, footer, className, children }: BottomSheetContentProps): import("react").JSX.Element;
/**
 * A sheet that rises from the bottom edge, for a short choice or a few inputs on mobile.
 * It closes by dragging down, the backdrop, or Escape.
 *
 * `Root` holds the open state. `Trigger` and `Close` take `render={<Button />}`.
 */
export declare const BottomSheet: {
    Root: typeof Drawer.Root;
    Trigger: Drawer.Trigger;
    Close: Drawer.Close;
    Content: typeof BottomSheetContent;
};
export {};
