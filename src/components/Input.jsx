export default function Input({
    icon,
    type,
    placeholder,
    value,
    onChange,
    name,
}) {
    return (
        <div className="flex items-center border rounded-xl px-4 py-3 mt-2">

            {icon}

            <input
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="w-full ml-3 outline-none"
            />

        </div>
    );
}