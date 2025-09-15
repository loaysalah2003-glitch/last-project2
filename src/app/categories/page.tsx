
export default async function CategoriesPage() {
 
  const res = await fetch(`${process.env.API}/categories`, {
    cache: "no-store", 
  });

  if (!res.ok) {
    throw new Error("Failed to fetch categories");
  }

  const data = await res.json();

  return (
    <div className="p-6">
     
      <h1 className="text-3xl font-bold mb-6 text-center">Categories</h1>

      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {data.data.map((category: any) => (
          <div
            key={category._id}
            className="rounded-lg shadow-md border p-3 hover:shadow-lg transition bg-white"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-40 object-cover rounded-md"
            />
            <h4 className="mt-3 text-center font-medium">{category.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}



