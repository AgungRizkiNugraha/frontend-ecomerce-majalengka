import {
    Heart,
    ShoppingCart
} from "lucide-react";

export default function ProductCard() {

    return (

        <div className="bg-white rounded-2xl shadow hover:shadow-xl overflow-hidden">

            <img
                src="https://images.unsplash.com/photo-1514996937319-344454492b37"
                className="h-56 w-full object-cover"
            />

            <div className="p-5">

                <div className="flex justify-between">

                    <h3 className="font-bold">

                        Batik Majalengka

                    </h3>

                    <Heart size={18} />

                </div>

                <p className="text-green-700 font-bold mt-2">

                    Rp25.000

                </p>

                <p className="text-gray-500 text-sm">

                    ⭐4.8 | Jatiwangi

                </p>

                <button className="mt-5 w-full bg-green-600 text-white rounded-xl py-2 flex justify-center gap-2">

                    <ShoppingCart size={18} />

                    Tambah Keranjang

                </button>

            </div>

        </div>

    );
}