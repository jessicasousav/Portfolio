// Fixed vertical line on the left; the dot of the section on screen lights up.
const DOTS = ["about", "projects", "experience", "skills", "contact"];

export default function SideNav({ active }) {
  return (
    <aside className="side" aria-label="Section indicator">
      <span className="side-line" />
      <ul className="side-dots">
        {DOTS.map((id) => (
          <li key={id}>
            <a href={`#${id}`} aria-label={id} className={active === id ? "on" : ""} />
          </li>
        ))}
      </ul>
    </aside>
  );
}
