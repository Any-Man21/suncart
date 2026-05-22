export default function TopBrands() {
  const brands = ["Ray-Ban", "LAKMÉ", "H&M", "FOSSIL"];

  return (
    <section className="py-16 px-4 md:px-12">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Top Brands</h2>
      </div>
      {/* Changed from grid to flex */}
      <div className="flex flex-wrap justify-center gap-6">
        {brands.map((brand, index) => (
          <div
            key={index}
            className="h-24 w-full sm:w-[40%] lg:w-[20%] flex items-center justify-center border border-white/10 rounded-xl bg-neutral/10 hover:bg-sun-gold/10 transition-all cursor-pointer"
          >
            <span className="text-xl font-bold tracking-widest">{brand}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
