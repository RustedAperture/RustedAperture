import { ProfileCard } from "@/components/ProfileCard"

export default function ContentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-start justify-center gap-4 bg-muted p-4 md:flex-row md:gap-8 md:p-8 print-layout">
      <div className="print-hidden w-full md:w-auto">
        <ProfileCard isHome={false} />
      </div>
      {children}
    </div>
  )
}
