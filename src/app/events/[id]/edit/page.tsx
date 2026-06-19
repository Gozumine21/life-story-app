import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { updateEvent } from "@/lib/actions";
import EventForm from "@/components/EventForm";

export default async function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user || !user.profile) {
    redirect("/login");
  }

  const event = await prisma.lifeEvent.findUnique({ where: { id } });
  if (!event || event.profileId !== user.profile.id) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="mb-6 text-xl font-bold text-zinc-900">人生イベントを編集</h1>
      <EventForm
        action={updateEvent.bind(null, event.id)}
        defaultEvent={event}
        submitLabel="更新する"
      />
    </div>
  );
}
