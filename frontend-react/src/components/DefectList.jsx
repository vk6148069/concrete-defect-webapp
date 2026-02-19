export default function DefectList({ defects }) {
  if (!defects.length) return <p>No defects detected</p>;

  const clean = (name) =>
    name.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <>
      <h4>Detected Defects</h4>
      <ul>
        {defects.map((d, i) => (
          <li key={i}>{clean(d)}</li>
        ))}
      </ul>
    </>
  );
}
