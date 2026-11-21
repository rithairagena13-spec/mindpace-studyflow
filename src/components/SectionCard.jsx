
export default function SectionCard({ title, description, icon: Icon, children }) {
  return (
    <section className="rounded-2xl border border-[#E8DFEF] bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        {Icon && (
          <div className="rounded-xl bg-[#F5F0F8] p-3 text-[#A995C7]">
            <Icon className="h-6 w-6" />
          </div>
        )}

        <div>
          <h2 className="font-semibold text-[#392B46]">{title}</h2>
          {description && (
            <p className="mt-1 text-sm text-[#8B8195]">{description}</p>
          )}
        </div>
      </div>

      <div>{children}</div>
    </section>
  )
}
