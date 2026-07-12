export default function AuthLayout({
    title,
    subtitle,
    image,
    children,
}) {
    return (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-50 via-white to-purple-100">

            <div className="grid lg:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden max-w-6xl w-full">

                <div className="hidden lg:flex bg-indigo-600 text-white flex-col justify-center items-center p-12">

                    <h1 className="text-5xl font-bold">
                        ShopEase
                    </h1>

                    <p className="mt-5 text-center">
                        Belanja lebih mudah dan nyaman.
                    </p>

                    <img
                        src={image}
                        className="rounded-2xl mt-10 h-80 object-cover"
                    />

                </div>

                <div className="p-12">

                    <h2 className="text-4xl font-bold">
                        {title}
                    </h2>

                    <p className="text-gray-500 mt-2">
                        {subtitle}
                    </p>

                    {children}

                </div>

            </div>

        </div>
    );
}