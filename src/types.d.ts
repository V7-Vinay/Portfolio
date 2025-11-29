// Type declarations for third-party modules

// Radix UI modules
declare module '@radix-ui/react-accordion';
declare module '@radix-ui/react-alert-dialog';
declare module '@radix-ui/react-aspect-ratio';
declare module '@radix-ui/react-avatar';
declare module '@radix-ui/react-checkbox';
declare module '@radix-ui/react-collapsible';
declare module '@radix-ui/react-context-menu';
declare module '@radix-ui/react-dialog';
declare module '@radix-ui/react-dropdown-menu';
declare module '@radix-ui/react-hover-card';
declare module '@radix-ui/react-label';
declare module '@radix-ui/react-menubar';
declare module '@radix-ui/react-navigation-menu';
declare module '@radix-ui/react-popover';
declare module '@radix-ui/react-progress';
declare module '@radix-ui/react-radio-group';
declare module '@radix-ui/react-scroll-area';
declare module '@radix-ui/react-select';
declare module '@radix-ui/react-separator';
declare module '@radix-ui/react-slider';
declare module '@radix-ui/react-slot';
declare module '@radix-ui/react-switch';
declare module '@radix-ui/react-tabs';
declare module '@radix-ui/react-toast';
declare module '@radix-ui/react-toggle';
declare module '@radix-ui/react-toggle-group';
declare module '@radix-ui/react-tooltip';

// Other modules
declare module 'lucide-react';
declare module 'sonner';
declare module 'react-day-picker';
declare module 'cmdk';
declare module 'vaul';
declare module 'embla-carousel-react' {
  export interface EmblaOptionsType {
    axis?: 'x' | 'y';
    align?: 'start' | 'center' | 'end';
    containScroll?: boolean | string;
    direction?: 'ltr' | 'rtl';
    dragFree?: boolean;
    dragThreshold?: number | boolean;
    duration?: number;
    loop?: boolean;
    skipSnaps?: boolean;
    slidesToScroll?: number | 'auto';
    speed?: number;
    startIndex?: number;
    watchDrag?: boolean;
    watchResize?: boolean;
    watchSlides?: boolean;
    [key: string]: any;
  }
  
  export type UseEmblaCarouselType = [
    (node: HTMLElement | null) => void,
    any
  ];
  
  export default function useEmblaCarousel(
    options?: EmblaOptionsType,
    plugins?: any[]
  ): UseEmblaCarouselType;
}

declare module 'recharts' {
  import * as React from 'react';
  
  export interface ResponsiveContainerProps {
    children?: React.ReactNode;
    aspect?: number;
    width?: string | number;
    height?: string | number;
    minHeight?: string | number;
    minWidth?: string | number;
    debounce?: number;
    id?: string | number;
    className?: string;
    [key: string]: any;
  }
  
  export const ResponsiveContainer: React.ComponentType<ResponsiveContainerProps>;
  
  export interface TooltipProps {
    active?: boolean;
    allowEscapeViewBox?: { x?: boolean; y?: boolean };
    animationBegin?: number;
    animationDuration?: number;
    animationEasing?: 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear';
    content?: React.ReactElement | ((props: any) => React.ReactElement);
    coordinate?: { x?: number; y?: number };
    cursor?: boolean | React.ReactElement | ((props: any) => React.ReactElement) | { stroke?: string; strokeWidth?: number };
    filterNull?: boolean;
    formatter?: (value: any, name: any, item: any, index: number, payload: any) => React.ReactNode;
    isAnimationActive?: boolean;
    itemStyle?: React.CSSProperties;
    label?: string | number;
    labelFormatter?: (label: any, payload: any[]) => React.ReactNode;
    labelStyle?: React.CSSProperties;
    offset?: number;
    payload?: any[];
    position?: { x?: number; y?: number };
    separator?: string;
    viewBox?: { x?: number; y?: number; width?: number; height?: number };
    wrapperStyle?: React.CSSProperties;
    [key: string]: any;
  }
  
  export const Tooltip: React.ComponentType<TooltipProps> & {
    displayName?: string;
  };
  
  export interface LegendProps {
    align?: 'left' | 'center' | 'right';
    iconSize?: number;
    iconType?: 'line' | 'plainline' | 'square' | 'rect' | 'circle' | 'cross' | 'diamond' | 'star' | 'triangle' | 'wye';
    layout?: 'horizontal' | 'vertical';
    payload?: any[];
    verticalAlign?: 'top' | 'middle' | 'bottom';
    wrapperStyle?: React.CSSProperties;
    content?: React.ReactElement | ((props: any) => React.ReactElement);
    formatter?: (value: any, entry: any, index: number) => React.ReactNode;
    [key: string]: any;
  }
  
  export const Legend: React.ComponentType<LegendProps> & {
    displayName?: string;
    LegendProps?: LegendProps;
  };
  
  // Export types as namespace members
  export namespace Legend {
    export type LegendProps = LegendProps;
  }
  
  export namespace Tooltip {
    export type TooltipProps = TooltipProps;
  }
  
  export const LineChart: React.ComponentType<any>;
  export const BarChart: React.ComponentType<any>;
  export const PieChart: React.ComponentType<any>;
  export const AreaChart: React.ComponentType<any>;
  export const ComposedChart: React.ComponentType<any>;
  export const RadarChart: React.ComponentType<any>;
  export const RadialBarChart: React.ComponentType<any>;
  export const ScatterChart: React.ComponentType<any>;
  export const FunnelChart: React.ComponentType<any>;
  export const Treemap: React.ComponentType<any>;
  export const Sankey: React.ComponentType<any>;
  
  export const Line: React.ComponentType<any>;
  export const Bar: React.ComponentType<any>;
  export const Pie: React.ComponentType<any>;
  export const Cell: React.ComponentType<any>;
  export const Area: React.ComponentType<any>;
  export const XAxis: React.ComponentType<any>;
  export const YAxis: React.ComponentType<any>;
  export const ZAxis: React.ComponentType<any>;
  export const CartesianGrid: React.ComponentType<any>;
  export const ReferenceLine: React.ComponentType<any>;
  export const ReferenceArea: React.ComponentType<any>;
  export const ReferenceDot: React.ComponentType<any>;
  export const Brush: React.ComponentType<any>;
  export const ErrorBar: React.ComponentType<any>;
  export const Label: React.ComponentType<any>;
  export const LabelList: React.ComponentType<any>;
  export const Dot: React.ComponentType<any>;
  export const Sector: React.ComponentType<any>;
  export const Curve: React.ComponentType<any>;
  export const Rectangle: React.ComponentType<any>;
  export const Polygon: React.ComponentType<any>;
  export const Layer: React.ComponentType<any>;
  export const Text: React.ComponentType<any>;
  export const Customized: React.ComponentType<any>;
}
declare module 'input-otp' {
  import * as React from 'react';
  
  export interface OTPInputSlot {
    char: string | null;
    hasFakeCaret: boolean;
    isActive: boolean;
  }
  
  export interface OTPInputContextValue {
    slots: OTPInputSlot[];
    [key: string]: any;
  }
  
  export const OTPInputContext: React.Context<OTPInputContextValue | undefined>;
  
  export interface OTPInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    maxLength?: number;
    containerClassName?: string;
    [key: string]: any;
  }
  
  export const OTPInput: React.ForwardRefExoticComponent<OTPInputProps & React.RefAttributes<HTMLInputElement>>;
}

declare module 'react-hook-form' {
  import * as React from 'react';
  
  export type FieldValues = Record<string, any>;
  export type FieldPath<TFieldValues extends FieldValues> = string & keyof TFieldValues;
  export type FieldPathValue<TFieldValues extends FieldValues, TFieldPath extends FieldPath<TFieldValues>> = TFieldValues[TFieldPath];
  
  export type ControllerProps<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
  > = {
    name: TName;
    control?: any;
    defaultValue?: FieldPathValue<TFieldValues, TName>;
    rules?: any;
    shouldUnregister?: boolean;
    render?: (props: any) => React.ReactElement;
    [key: string]: any;
  };
  
  export const Controller: React.ComponentType<ControllerProps>;
  export const FormProvider: React.ComponentType<any>;
  export function useFormContext<TFieldValues extends FieldValues = FieldValues>(): any;
  
  export function useForm<TFieldValues extends FieldValues = FieldValues>(options?: any): any;
}

declare module 'react-resizable-panels' {
  import * as React from 'react';
  
  export interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
    defaultSize?: number;
    minSize?: number;
    maxSize?: number;
    collapsible?: boolean;
    onCollapse?: (collapsed: boolean) => void;
    [key: string]: any;
  }
  
  export const Panel: React.ComponentType<PanelProps>;
  
  export interface PanelGroupProps extends React.HTMLAttributes<HTMLDivElement> {
    direction?: 'horizontal' | 'vertical';
    autoSaveId?: string;
    [key: string]: any;
  }
  
  export const PanelGroup: React.ComponentType<PanelGroupProps>;
  
  export interface PanelResizeHandleProps extends React.HTMLAttributes<HTMLDivElement> {
    [key: string]: any;
  }
  
  export const PanelResizeHandle: React.ComponentType<PanelResizeHandleProps>;
}

declare module 'tailwind-merge' {
  export type ClassValue = string | number | boolean | undefined | null | { [key: string]: any } | ClassValue[];
  
  export function twMerge(...classes: ClassValue[]): string;
}

declare module 'react-router-dom' {
  import * as React from 'react';
  
  export interface Location {
    pathname: string;
    search: string;
    hash: string;
    state: any;
    key: string;
  }
  
  export function useLocation(): Location;
  export function useNavigate(): (to: string | number, options?: { replace?: boolean; state?: any }) => void;
  export function useParams<T extends Record<string, string> = Record<string, string>>(): T;
  export function useSearchParams(): [URLSearchParams, (params: URLSearchParams | ((prev: URLSearchParams) => URLSearchParams)) => void];
  
  export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    to: string;
    replace?: boolean;
    state?: any;
    reloadDocument?: boolean;
  }
  
  export const Link: React.ForwardRefExoticComponent<LinkProps & React.RefAttributes<HTMLAnchorElement>>;
  
  export interface NavLinkProps extends LinkProps {
    caseSensitive?: boolean;
    end?: boolean;
    className?: string | ((props: { isActive: boolean; isPending: boolean }) => string);
    style?: React.CSSProperties | ((props: { isActive: boolean; isPending: boolean }) => React.CSSProperties);
    children?: React.ReactNode | ((props: { isActive: boolean; isPending: boolean }) => React.ReactNode);
  }
  
  export const NavLink: React.ForwardRefExoticComponent<NavLinkProps & React.RefAttributes<HTMLAnchorElement>>;
  
  export interface BrowserRouterProps {
    children?: React.ReactNode;
    basename?: string;
    future?: {
      v7_startTransition?: boolean;
      v7_relativeSplatPath?: boolean;
    };
  }
  
  export const BrowserRouter: React.ComponentType<BrowserRouterProps>;
  
  export interface RoutesProps {
    children?: React.ReactNode;
    location?: Partial<Location> | string;
  }
  
  export const Routes: React.ComponentType<RoutesProps>;
  
  export interface RouteProps {
    path?: string;
    element?: React.ReactElement | null;
    index?: boolean;
    children?: React.ReactNode;
  }
  
  export const Route: React.ComponentType<RouteProps>;
}

// Type declarations for class-variance-authority
declare module "class-variance-authority" {
  export function cva(base: string, config?: any): any;
  export type VariantProps<T> = any;
}

