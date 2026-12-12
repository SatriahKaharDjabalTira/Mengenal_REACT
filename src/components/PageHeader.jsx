export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <header>
      <div>
        {eyebrow && <p className="welcome">{eyebrow}</p>}
        <h1>{title}</h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
      </div>
      {children && <div className="header-slot">{children}</div>}
    </header>
  );
}
