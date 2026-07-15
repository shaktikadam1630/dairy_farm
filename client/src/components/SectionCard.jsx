export default function SectionCard({ title, children }) {
  return (
    <section className="section-card">
      <div className="section-title"><h2>{title}</h2></div>
      {children}
    </section>
  );
}
