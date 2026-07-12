export default function Button({
    children,
    type = "button",
    onClick,
    className = "",
}) {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`w-full bg-indigo-600 hover:bg-indigo-700 duration-300 text-white py-3 rounded-xl font-semibold ${className}`}
        >
            {children}
        </button>
    );
}