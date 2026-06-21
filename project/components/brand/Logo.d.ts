import React from 'react';

export interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Full wordmark or the globe mark only. Default "wordmark". */
  variant?: 'wordmark' | 'mark';
  /** "color" (navy+orange), "white" (for dark navy bgs), or "orange" (mark on orange square). */
  color?: 'color' | 'white' | 'orange';
  /** Rendered height in px. */
  height?: number;
  /** Override the image src entirely. */
  src?: string;
  /** Prefix to the assets/ folder, relative to the consuming page. Default "assets/". */
  basePath?: string;
}

/** USTOUR logo — wordmark or globe mark, in color/white. */
export function Logo(props: LogoProps): JSX.Element;
