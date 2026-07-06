const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconJavaScript(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path {...stroke} d="M7 4h10v4H9v2h6v4H9v2h8v4H7" />
    </svg>
  );
}

export function IconTypeScript(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path {...stroke} d="M7 4h10v4H9v2h6v4H9v6" />
      <path {...stroke} d="M4 7h4" />
    </svg>
  );
}

export function IconPython(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path
        {...stroke}
        d="M8 4h5c2 0 3 1 3 3v3H8c-2 0-3 1-3 3v4c0 2 1 3 3 3h1"
      />
      <path
        {...stroke}
        d="M16 20h-5c-2 0-3-1-3-3v-3h8c2 0 3-1 3-3V7c0-2-1-3-3-3h-1"
      />
      <circle cx="8" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconReact(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <ellipse cx="12" cy="12" rx="7" ry="3" {...stroke} />
      <ellipse
        cx="12"
        cy="12"
        rx="7"
        ry="3"
        transform="rotate(60 12 12)"
        {...stroke}
      />
      <ellipse
        cx="12"
        cy="12"
        rx="7"
        ry="3"
        transform="rotate(120 12 12)"
        {...stroke}
      />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconNode(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path {...stroke} d="M12 4 5 8v8l7 4 7-4V8l-7-4Z" />
      <path {...stroke} d="m12 4 7 4v8l-7 4" />
      <path {...stroke} d="M12 4 5 8" />
    </svg>
  );
}

export function IconMongo(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path {...stroke} d="M12 4c1.8 2 3.2 4.2 3.2 7.2 0 2.4-1 4.3-2.5 5.8" />
      <path {...stroke} d="M12 4c-1.8 2-3.2 4.2-3.2 7.2 0 2.4 1 4.3 2.5 5.8" />
      <path {...stroke} d="M10 4.5c1.2 1.8 2 3.8 2 6.2 0 1.9-.6 3.6-1.6 5" />
      <path {...stroke} d="M14 4.5c-1.2 1.8-2 3.8-2 6.2 0 1.9.6 3.6 1.6 5" />
    </svg>
  );
}

export function IconPostgres(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path {...stroke} d="M7 5h7c2.2 0 4 1.8 4 4v6c0 2.2-1.8 4-4 4H7" />
      <path {...stroke} d="M7 5v14" />
      <path {...stroke} d="M11 5v14" />
      <path {...stroke} d="M7 9h7" />
      <path {...stroke} d="M7 15h7" />
    </svg>
  );
}

export function IconAws(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path {...stroke} d="M7 7h10v10H7z" />
      <path {...stroke} d="M10 10h4v4h-4z" />
      <path {...stroke} d="M4 12h3" />
      <path {...stroke} d="M17 12h3" />
      <path {...stroke} d="M12 4v3" />
      <path {...stroke} d="M12 17v3" />
    </svg>
  );
}

export function IconStripe(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path
        {...stroke}
        d="M8 8c0-2 1.4-3 3.5-3 2.3 0 3.5 1 3.5 2.5 0 2.7-4 3-4 6.2 0 .8.3 1.3 1 1.3 1 0 2.2-.8 2.2-2.3"
      />
      <path
        {...stroke}
        d="M12 18.5c-.7 0-1.2-.5-1.2-1.2 0-.8.5-1.3 1.2-1.3s1.2.5 1.2 1.3c0 .7-.5 1.2-1.2 1.2Z"
      />
    </svg>
  );
}

export function IconGit(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path {...stroke} d="M12 4 4 12l8 8 8-8-8-8Z" />
      <path {...stroke} d="M12 4v16" />
      <path {...stroke} d="M8 8v8" />
    </svg>
  );
}

export function IconGitHub(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path
        {...stroke}
        d="M9 20c-3 .8-3-1.5-4-2 0 0-1 0-1-1 0 0 1.8-.3 3.5-1.4"
      />
      <path
        {...stroke}
        d="M15 20c3 .8 3-1.5 4-2 0 0 1 0 1-1 0 0-1.8-.3-3.5-1.4"
      />
      <path
        {...stroke}
        d="M12 4c-4 0-7 3-7 7 0 3.2 2 5.8 4.8 6.8.4.1.5-.2.5-.4v-1.5c-2 .5-2.4-.9-2.4-.9-.3-.8-.8-1-.8-1-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.8.9 2.2.7.1-.5.3-.9.5-1.1-1.8-.2-3.7-.9-3.7-4.1 0-.9.3-1.6.8-2.2-.1-.2-.3-.9.1-1.9 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.4.1 2 .3c1.5-1 2.2-.8 2.2-.8.4 1 .2 1.7.1 1.9.5.6.8 1.3.8 2.2 0 3.2-1.9 3.9-3.7 4.1.3.3.6.8.6 1.6v2.4c0 .2.1.5.6.4A7.1 7.1 0 0 0 19 11c0-4-3-7-7-7Z"
      />
    </svg>
  );
}

export function IconTailwind(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path {...stroke} d="M7 5c2.5 2 4.5 3.5 5.5 5.5S14 13 16 15" />
      <path {...stroke} d="M7 11c2.5 2 4.5 3.5 5.5 5.5S14 19 16 21" />
    </svg>
  );
}

export function IconSocket(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path {...stroke} d="M7 7h10v10H7z" />
      <path {...stroke} d="M10 10h4v4h-4z" />
      <path {...stroke} d="M5 12h3" />
      <path {...stroke} d="M16 12h3" />
      <path {...stroke} d="M12 5v3" />
      <path {...stroke} d="M12 16v3" />
    </svg>
  );
}

export function IconJwt(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" {...props}>
      <path {...stroke} d="M12 4v16" />
      <path {...stroke} d="M8 7h8" />
      <path {...stroke} d="M8 17h8" />
      <path {...stroke} d="M6 10h12" />
    </svg>
  );
}

export function IconCode(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
      <path {...stroke} d="M9 6 3 12l6 6M15 6l6 6-6 6" />
    </svg>
  );
}

export function IconWindow(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
      <rect x="3" y="4.5" width="18" height="15" rx="2" {...stroke} />
      <path {...stroke} d="M3 9h18" />
      <circle cx="6" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="8.2" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconServer(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
      <rect x="3.5" y="4" width="17" height="6.5" rx="1.5" {...stroke} />
      <rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5" {...stroke} />
      <circle cx="7" cy="7.25" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="7" cy="16.75" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconDatabaseCloud(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
      <ellipse cx="12" cy="6" rx="7" ry="2.4" {...stroke} />
      <path {...stroke} d="M5 6v6c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4V6" />
      <path {...stroke} d="M5 12v5.5c0 1.3 3.1 2.5 7 2.5s7-1.2 7-2.5V12" />
    </svg>
  );
}

export function IconWrench(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
      <path
        {...stroke}
        d="M14.7 6.3a4 4 0 0 0-5.4 4.9L4 16.5V20h3.5l5.3-5.3a4 4 0 0 0 4.9-5.4l-2.6 2.6-2-2 2.6-2.6Z"
      />
    </svg>
  );
}

export function IconCap(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
      <path {...stroke} d="m12 4 9 4.5-9 4.5-9-4.5 9-4.5Z" />
      <path {...stroke} d="M7 11v4.2c0 1.1 2.24 2 5 2s5-.9 5-2V11" />
      <path {...stroke} d="M21 8.5v5" />
    </svg>
  );
}

export const CATEGORY_ICONS = {
  languages: IconCode,
  frontend: IconWindow,
  backend: IconServer,
  data_and_cloud: IconDatabaseCloud,
  tooling: IconWrench,
};
