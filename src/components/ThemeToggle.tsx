import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react"
import { useTheme, type ThemePreference } from "../theme"

const options: { value: ThemePreference; label: string; Icon: LucideIcon }[] = [
    { value: "light", label: "Light", Icon: Sun },
    { value: "dark", label: "Dark", Icon: Moon },
    { value: "system", label: "System", Icon: Monitor },
]

export default function ThemeToggle() {
    const [preference, setPreference] = useTheme()

    return (
        <div role="group" aria-label="Theme" className="flex w-fit items-center gap-1 rounded-full border border-neutral-700 p-1">
            {options.map(({ value, label, Icon }) => (
                <button
                    key={value}
                    type="button"
                    title={`${label} theme`}
                    aria-label={`${label} theme`}
                    aria-pressed={preference === value}
                    onClick={() => setPreference(value)}
                    className={`flex items-center gap-1 rounded-full p-1.5 cursor-pointer duration-200
                        ${preference === value ? "bg-neutral-700 text-white" : "text-neutral-400 hover:text-white"}`}
                >
                    <Icon size={16}/>
                    {/* <span className="xl:hidden text-xs pr-1">{label}</span> */}
                </button>
            ))}
        </div>
    )
}
