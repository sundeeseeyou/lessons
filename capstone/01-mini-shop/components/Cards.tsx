import { PRODUCTS } from "@/data/products";
import Link from "next/link";

type Props = {
  searchParams: Promise<{ q?: string | string[] }>;
};

export default async function CardPrice({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = (q ?? "").toString().toLowerCase();
  const found = PRODUCTS.filter((p) => p.name.toLowerCase().includes(query));

  return (
    <>
      <p className="relative pb-8">Searching: {q}</p>
      {found.length === 0 ? (
        <p>Product Not Found</p>
      ) : (
        <div className="lg:grid lg:grid-cols-3 gap-8">
          {found.map((x) => (
            <Link href={`/products/${x.slug}`} key={x.id}>
              <div className="flex flex-col rounded-[20px] p-4 border border-line bg-base shadow-xs hover:border-foreground/20 transition-colors duration-500 ease-in-out">
                <div className="flex flex-col text-8xl justify-center items-center bg-orange-900/15 aspect-3/2 rounded-md">
                  {x.emoji}
                </div>
                <h2 className="text-xl font-bold mt-4 mb-2">{x.name}</h2>
                <p className="text-sm/snug text-foreground/50">
                  {x.description}
                </p>
                <p className="text-2xl font-bold self-end">
                  Rp{x.price.toLocaleString("id-ID")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
