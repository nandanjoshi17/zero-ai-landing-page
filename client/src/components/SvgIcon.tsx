/**
 * SVG Icon Component
 * Loads SVG assets from public folder with proper styling
 * No external icon libraries - all SVGs are custom
 */

interface SvgIconProps {
  name: string;
  className?: string;
  width?: number;
  height?: number;
  fill?: string;
  stroke?: string;
}

export function SvgIcon({
  name,
  className = "w-6 h-6",
  width,
  height,
  fill = "currentColor",
  stroke,
}: SvgIconProps) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={stroke}
      xmlns="http://www.w3.org/2000/svg"
    >
      <use href={`/${name}.svg#icon`} />
    </svg>
  );
}

// Specific icon components for common use cases
export function ChevronDown(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="chevron-down" {...props} />;
}

export function ChevronUp(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="chevron-up" {...props} />;
}

export function ChevronLeft(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="chevron-left" {...props} />;
}

export function ChevronRight(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="chevron-right" {...props} />;
}

export function Search(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="search" {...props} />;
}

export function Settings(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="cog-8-tooth" {...props} />;
}

export function TrendingUp(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="arrow-trending-up" {...props} />;
}

export function Link(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="link" {...props} />;
}

export function LinkSolid(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="link-solid" {...props} />;
}

export function ChartPie(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="chart-pie" {...props} />;
}

export function XMark(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="x-mark" {...props} />;
}

export function ArrowPath(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="arrow-path" {...props} />;
}

export function Cube(props: Omit<SvgIconProps, "name">) {
  return <SvgIcon name="cube-16-solid" {...props} />;
}
