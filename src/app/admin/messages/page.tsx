import { getMessages } from "@/lib/content";
import { markMessageRead, deleteMessage } from "@/app/admin/actions";
import MessageList from "./MessageList";

export const dynamic = "force-dynamic";

export default async function AdminMessages() {
  const messages = await getMessages();
  return (
    <section>
      <h1 className="font-display text-2xl font-bold text-fog-100">Messages</h1>
      <p className="mt-1 text-sm text-fog-500">
        {messages.length} received via the public contact form.
      </p>
      <MessageList
        messages={messages}
        onRead={markMessageRead}
        onDelete={deleteMessage}
      />
    </section>
  );
}
