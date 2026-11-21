
export default function ProgressCard({ title, value, description, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-[#E8DFEF] bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#756781]">{title}</p>

        <div className="rounded-xl bg-[#F5F0F8] p-3 text-[#A995C7]">
          <Icon className="h-6 w-6" />
        </div>
      </div>

      <h2 className="mt-5 text-3xl font-bold text-[#392B46]">{value}</h2>

      <p className="mt-2 text-sm text-[#8B8195]">{description}</p>
    </div>
  )
}
