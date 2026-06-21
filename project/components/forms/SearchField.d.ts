import React from 'react';

export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** Called when the clear (×) button is pressed. */
  onClear?: () => void;
  placeholder?: string;
  size?: 'sm' | 'md';
}

/** Pill search input with leading icon and a clear button that appears when filled. */
export function SearchField(props: SearchFieldProps): JSX.Element;
