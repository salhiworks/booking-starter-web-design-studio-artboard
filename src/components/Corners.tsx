/** The outline and four corner points a drawing tool puts round a thing that is selected (site.css, .pts). */
export function Corners({ label }: { label?: string }) {
  return (
    <span className="pts" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      {label && <b className="dim" data-n={label} />}
    </span>
  );
}
