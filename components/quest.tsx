import {
    Avatar,
    AvatarFallback,
} from "@/components/ui/avatar"

interface QuestProps {
    content: string;
}

export const QuestBabble = ({ content }: QuestProps) => {
    return <div className="flex flex-row-reverse">
        <Avatar>
            <AvatarFallback>Q</AvatarFallback>
        </Avatar>
        <div className="pt-2 mr-1">
            {content}
        </div>
    </div>;
}
