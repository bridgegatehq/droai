type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Icon({ name, className = "h-6 w-6" }: IconProps & { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    shield: <path d="M12 3.5c2.4 1.7 4.8 2.4 7 2.5v5.6c0 4.3-2.8 7.2-7 8.9-4.2-1.7-7-4.6-7-8.9V6c2.2-.1 4.6-.8 7-2.5ZM8.8 12l2.3 2.3 4.2-4.4" />,
    thermometer: <path d="M7 14.2V6a2.5 2.5 0 0 1 5 0v8.2a4 4 0 1 1-5 0ZM9.5 9.5v7.5M16 5.5h4M16 9h3M16 12.5h4" />,
    plant: <path d="M12 21V9M12 9c-2-1.4-2-4 0-6 2 2 2 4.6 0 6ZM12 14c-3 .2-4.7-1.4-5-4.2 3-.2 4.7 1.4 5 4.2ZM12 14c3 .2 4.7-1.4 5-4.2-3-.2-4.7 1.4-5 4.2ZM12 19c-3 .2-4.7-1.4-5-4.2 3-.2 4.7 1.4 5 4.2ZM12 19c3 .2 4.7-1.4 5-4.2-3-.2-4.7 1.4-5 4.2Z" />,
    droplet: <path d="M12 3.5c3 3.6 5.5 6.5 5.5 10a5.5 5.5 0 0 1-11 0c0-3.5 2.5-6.4 5.5-10ZM9.5 14a2.6 2.6 0 0 0 2.5 2.5" />,
    clipboard: <path d="M8.5 5H7a2 2 0 0 0-2 2v11.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1.5M10 3.5h4a1.5 1.5 0 0 1 0 3h-4a1.5 1.5 0 0 1 0-3ZM8.8 13.5l2.2 2.2 4.2-4.4" />,
    terrain: <path d="M3 18.5 8.5 8.5c.5-.9 1.5-.9 2 0L13 13l1.5-2.3c.5-.8 1.5-.8 2 0L21 18.5M3 18.5h18M17.5 6.5h.01" />,
    recycle: <path d="M5 11a7.2 7.2 0 0 1 12.5-3.5L19 9M19 4.8V9h-4.2M19 13a7.2 7.2 0 0 1-12.5 3.5L5 15M5 19.2V15h4.2" />,
    people: <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.5 19c0-3 2.3-5 5.5-5s5.5 2 5.5 5M16 5.5a2.7 2.7 0 0 1 0 5.2M17 14.2c2.2.5 3.5 2.2 3.5 4.8" />,
    book: <path d="M4 5.5A2 2 0 0 1 6 4h4a2 2 0 0 1 2 2v13a1.5 1.5 0 0 0-1.5-1.5H4ZM20 5.5A2 2 0 0 0 18 4h-4a2 2 0 0 0-2 2v13a1.5 1.5 0 0 1 1.5-1.5H20Z" />,
    bank: <path d="M3.5 9.5 12 4l8.5 5.5M5.5 10.5v8M10 10.5v8M14 10.5v8M18.5 10.5v8M3.5 20.5h17M4.5 19.5h15" />,
    balance: <path d="M12 4v16M6.5 20h11M5 7.5h14M5 7.5 3 13a2.6 2.6 0 0 0 4 0L5 7.5ZM19 7.5 17 13a2.6 2.6 0 0 0 4 0l-2-5.5ZM12 4.5a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z" />,
    chart: <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" />,
    globe: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3.5 9.5h17M3.5 14.5h17M12 3c-2.6 2.4-4 5.4-4 9s1.4 6.6 4 9c2.6-2.4 4-5.4 4-9s-1.4-6.6-4-9Z" />,
    search: <path d="M11 17.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM16 16l4 4" />,
    layers: <path d="M12 4 4 8.5l8 4.5 8-4.5L12 4ZM4.5 12.5 12 16.8l7.5-4.3M4.5 16.3 12 20.5l7.5-4.2" />,
    home: <path d="M4 11.5 12 5l8 6.5M6.5 10v9.5h11V10M10 19.5V15a2 2 0 0 1 4 0v4.5" />,
    route: <path d="M6 8.5a2.2 2.2 0 1 0 0-4.5 2.2 2.2 0 0 0 0 4.5ZM18 20a2.2 2.2 0 1 0 0-4.5 2.2 2.2 0 0 0 0 4.5ZM8.5 6.2H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5" />,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} {...base}>
      {paths[name] ?? paths.shield}
    </svg>
  );
}


