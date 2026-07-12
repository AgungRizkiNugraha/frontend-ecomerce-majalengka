import Navbar from "../../components/dashboard/Navbar";
import HeroSlider from "../../components/dashboard/HeroSlider";
import CategorySection from "../../components/dashboard/CategorySection";
import FlashSale from "../../components/dashboard/FlashSale";
import ProductGrid from "../../components/dashboard/ProductGrid";
import Footer from "../../components/dashboard/Footer";

export default function Dashboard() {
    return (
        <div className="bg-gray-100 min-h-screen">

            <Navbar />

            <HeroSlider />

            <CategorySection />

            <FlashSale />

            <ProductGrid />

            <Footer />

        </div>
    );
}