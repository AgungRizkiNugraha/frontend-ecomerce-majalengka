import ProductCard from "./ProductCard";

export default function ProductGrid() {

    return (

        <div className="max-w-7xl mx-auto mt-12">

            <h2 className="text-3xl font-bold mb-8">

                Bangga Buatan Majalengka

            </h2>

            <div className="grid grid-cols-4 gap-8">

                {Array.from({ length: 8 }).map((_, index) => (

                    <ProductCard key={index} />

                ))}

            </div>

        </div>

    );
}