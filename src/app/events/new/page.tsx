import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { createEvent } from "@/lib/actions";
import EventForm from "@/components/EventForm";

export default async function NewEventPage() {
  const user = await getCurrentUser();
  if (!user || !user.profile) {
    redirect("/login");
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="mb-6 text-xl font-bold text-zinc-900">人生イベントを追加</h1>
      <EventForm action={createEvent} submitLabel="追加する" />
    </div>
  );
}
