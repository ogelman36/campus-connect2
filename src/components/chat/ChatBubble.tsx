import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface ChatBubbleProps {
  message: {
    id: string;
    content: string;
    timestamp: string;
    senderId: string;
  };
  isOwnMessage: boolean;
  senderName: string;
  senderAvatar?: string;
}

export function ChatBubble({
  message,
  isOwnMessage,
  senderName,
  senderAvatar,
}: ChatBubbleProps) {
  return (
    <div
      className={cn(
        "flex items-end space-x-2 mb-4",
        isOwnMessage ? "flex-row-reverse space-x-reverse" : ""
      )}
    >
      <Avatar className="h-8 w-8 flex-shrink-0">
        <AvatarImage src={senderAvatar} />
        <AvatarFallback>
          {senderName
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </AvatarFallback>
      </Avatar>

      <div
        className={cn("max-w-xs lg:max-w-md", isOwnMessage ? "text-right" : "")}
      >
        <div
          className={cn(
            "rounded-lg px-3 py-2 text-sm",
            isOwnMessage
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-900"
          )}
        >
          {message.content}
        </div>
        <div
          className={cn(
            "text-xs text-gray-500 mt-1",
            isOwnMessage ? "text-right" : ""
          )}
        >
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
}
