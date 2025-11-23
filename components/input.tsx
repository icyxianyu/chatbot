import { useCallback } from "react";
import { Input as InputComponent } from "@/components/ui/input"
type InputProps = {
    onInput: (value: string) => void;
    className?: string;
    disabled?: boolean;
}
export const Input = ({ onInput, ...props }: InputProps) => {
    const handleChange = useCallback((event: React.KeyboardEvent<HTMLInputElement>) => {
        const target = event.target as HTMLInputElement;
        if (event.key === "Enter" && target.value.trim() !== '') {
            onInput(target.value);
            target.value = '';
        }
    }, [onInput])

    return <InputComponent placeholder="请输入内容，按回车发送" onKeyDown={handleChange} className={props.className} disabled={props.disabled} />;
}