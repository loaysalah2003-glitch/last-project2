
export default async function BrandsPage() {
  const res = await fetch(`${process.env.API}/brands`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch brands");
  }

  const data = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Brands</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {data.data.map((brand: any) => (
          <div
            key={brand._id}
            className="rounded-lg shadow-md border p-3 hover:shadow-lg transition bg-white"
          >
            <img
              src={brand.image}
              alt={brand.name}
              className="w-full h-40 object-contain rounded-md bg-gray-50"
            />
            <h4 className="mt-3 text-center font-medium">{brand.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}
