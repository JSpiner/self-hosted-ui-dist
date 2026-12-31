import { type HTMLAttributes, type ReactNode } from 'react';
export interface FieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    label: ReactNode;
    /** Help text shown under the control. */
    description?: ReactNode;
    /** Error text. When set, the control is marked invalid and this replaces the description. */
    error?: ReactNode;
    required?: boolean;
    disabled?: boolean;
    /** The control: `TextInput`, `TextArea`, or anything that calls `useFieldControl`. */
    children: ReactNode;
}
/** Gives a control its label, help text and error, and links them for assistive technology. */
export declare function Field({ label, description, error, required, disabled, id, className, children, ...rest }: FieldProps): import("react").JSX.Element;
interface ControlProps {
    id?: string;
    disabled?: boolean;
    required?: boolean;
    invalid?: boolean;
    'aria-describedby'?: string;
}
/**
 * Resolves a control's attributes from the surrounding `Field`. Props set on the
 * control itself win. Works without a `Field` too.
 */
export declare function useFieldControl(props: ControlProps): {
    id: string | undefined;
    disabled: boolean | undefined;
    required: boolean | undefined;
    invalid: boolean;
    'aria-invalid': true | undefined;
    'aria-describedby': string | undefined;
};
export {};
