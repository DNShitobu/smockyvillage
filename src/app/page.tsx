import HeroCarousel from "@/components/HeroCarousel";
import ProductGrid from "@/components/ProductGrid";

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <ProductGrid />
      
      {/* Promo Banner */}
      <section className="py-20 bg-gradient-to-r from-[#FFE100] via-[#00BCE7] to-[#E74683]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-black mb-4">
            FREE SHIPPING ON ORDERS $50+
          </h2>
          <p className="text-black/80 text-xl mb-8">
            For a limited time, get free shipping on all US orders over $50
          </p>
          <button className="bg-black text-white px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform">
            Shop Now
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#FFE100] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Fast Shipping</h3>
              <p className="text-gray-600">
                Get your orders delivered quickly with our express shipping options
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#00BCE7] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">↩️</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Easy Returns</h3>
              <p className="text-gray-600">
                Not satisfied? Return any item within 30 days for a full refund
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#E74683] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Authentic Quality</h3>
              <p className="text-gray-600">
                All products are officially licensed and made with premium materials
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Follow Us <span className="text-[#E74683]">@MRBEAST</span>
            </h2>
            <p className="text-gray-600">
              Tag us on social media to be featured
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop",
              "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=400&fit=crop",
              "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
              "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=400&fit=crop",
              "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=400&fit=crop",
              "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop",
            ].map((src, i) => (
              <div
                key={i}
                className="aspect-square bg-gray-200 rounded-xl overflow-hidden hover:scale-105 transition-transform cursor-pointer"
              >
                <img
                  src={src}
                  alt="Instagram post"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
