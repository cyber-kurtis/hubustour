import React from 'react';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Full name — used for initials and the deterministic tint color. */
  name?: string;
  /** Image URL. Falls back to initials if omitted. */
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Orange ring outline. */
  ring?: boolean;
  /** Green online status dot. */
  status?: boolean;
}

/** User avatar — image or auto-colored initials. */
export function Avatar(props: AvatarProps): JSX.Element;
