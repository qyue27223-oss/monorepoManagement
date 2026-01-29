/// <reference types="vite/client" />

declare namespace JSX {
  interface IntrinsicElements {
    'micro-app': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        name?: string;
        url?: string;
        iframe?: boolean;
        [key: string]: any;
      },
      HTMLElement
    >;
  }
}