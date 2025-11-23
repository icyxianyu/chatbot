"use client"
import { useCallback, useEffect, useRef, useState } from "react";
import { Input } from "./input";
import { ScrollArea } from "@/components/ui/scroll-area"
import { AnswerBabble } from "./answer";
import { QuestBabble } from "./quest";

interface talkProps {
    type: TalkType;
    key: string;
    content: string;
}

const enum TalkType {
    QUESTION = 'question',
    ANSWER = 'answer'
}

const enum TalkStatus {
    IDLE = 'idle',
    LOADING = 'loading',
    ERROR = 'error'
}

export const Container = () => {
    const [talk, setTalk] = useState<talkProps[]>([]);
    const [status, setStatus] = useState<TalkStatus>(TalkStatus.IDLE);

    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const handleFetchTalk = async (value: string) => {
        setStatus(TalkStatus.LOADING);
        const currentKey = Math.random().toString(36).substring(2, 15);
        const currentTalk: talkProps = {
            key: currentKey,
            type: TalkType.QUESTION,
            content: value
        };

        setTalk([...talk, currentTalk]);

        const response = await fetch('/api/talk', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: value }),
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        if (!reader) return;

        while (true) {
            const { done, value } = await reader.read();
            if (done) {
                setStatus(TalkStatus.IDLE);
                break;
            }

            const chunk = decoder.decode(value);
            const lines = chunk.split("\n\n");
            for (const line of lines) {
                if (line.startsWith("data:")) {
                    const value = JSON.parse(line.replace("data: ", "").trim());
                    const { type, content } = value;
                    switch (type) {
                        case "content":
                            setTalk(prevTalk => {
                                const lastTalk = prevTalk[prevTalk.length - 1];
                                if (lastTalk && lastTalk.type === TalkType.ANSWER) {
                                    const updatedTalk = { ...lastTalk, content: lastTalk.content + content };
                                    return [...prevTalk.slice(0, -1), updatedTalk];
                                } else {
                                    const newTalk: talkProps = {
                                        key: Math.random().toString(36).substring(2, 15),
                                        type: TalkType.ANSWER,
                                        content: content
                                    };
                                    return [...prevTalk, newTalk];
                                }
                            });
                            break;
                        case "usage":
                            console.log("usage", value.usage)
                        case "end":
                            break;
                        default:
                            break;
                    }

                }
            }
        }
    }

    const scrollToBottom = useCallback(() => {
        const scrollContainer = scrollAreaRef.current;
        if (scrollContainer) {
            const scroll = scrollContainer.querySelector('[data-radix-scroll-area-viewport]');
            if (scroll) {
                scroll.scrollTo({ top: scroll.scrollHeight, behavior: 'smooth' });
            }
        }
    }, [])


    useEffect(() => { scrollToBottom() }, [scrollToBottom, talk]);

    return (
        <div className="w-full h-screen flex flex-col">
            <div className="flex-1 min-h-0">
                <ScrollArea className="h-full w-full p-4" ref={scrollAreaRef}>
                    {
                        talk.map((item) => (
                            <div className="line mt-5" key={item.key}>
                                {
                                    item.type === 'question'
                                        ? <QuestBabble content={item.content} />
                                        : <AnswerBabble content={item.content} />
                                }

                            </div>
                        ))
                    }
                </ScrollArea>
            </div>
            <div className="p-4">
                <Input onInput={handleFetchTalk} className="w-[80%] mx-auto" disabled={status === TalkStatus.LOADING} />
            </div>
        </div>
    );
}