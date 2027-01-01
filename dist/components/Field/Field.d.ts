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
interface FieldGroupContextValue {
    labelId: string;
    describedBy: string | undefined;
    invalid: boolean;
}
export interface FieldGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    label: ReactNode;
    /** Help text shown under the controls. */
    description?: ReactNode;
    /** Error text. When set, it replaces the description. */
    error?: ReactNode;
    required?: boolean;
    /** `RadioGroup`, several `Checkbox`es, a `Switch`, a `Slider` or a `SegmentedControl`. */
    children: ReactNode;
}
/**
 * `Field` for controls that are not one text box: a set of radios or checkboxes, a switch, a slider.
 * It names the set for assistive technology and shows the help or error text under it.
 */
export declare function FieldGroup({ label, description, error, required, id, className, children, ...rest }: FieldGroupProps): import("react").JSX.Element;
/** For a control with no label of its own, such as a slider thumb: the ids of the surrounding `FieldGroup`. */
export declare function useFieldGroup(): FieldGroupContextValue | null;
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
