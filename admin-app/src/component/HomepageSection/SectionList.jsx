import SectionCard from "./SectionCard";

export default function SectionList({
  sections,

  onEdit,
}) {
  return (
    <>
      {sections.map((section) => (
        <SectionCard
          key={section.id}
          section={section}
          onEdit={onEdit}
          
        />
      ))}
    </>
  );
}