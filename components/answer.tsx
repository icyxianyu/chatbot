import {
    Avatar,
    AvatarFallback,
} from "@/components/ui/avatar"

interface AnswerProps {
    content: string;
}


export const AnswerBabble = ({ content }: AnswerProps) => {
    return <div className="flex flex-row">
        <Avatar>
            <AvatarFallback>A</AvatarFallback>
        </Avatar>
        <div className="pt-2 ml-1">
            {content}
        </div>
    </div>;
}