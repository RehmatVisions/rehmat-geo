import Link from "next/link";

export const metadata = {
  title: "Blog | Rehmat Ads",
  description: "Explore practical guides about ChatGPT Ads, Business Hub and Business Agent preparation.",
};

export default function Blog() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-bold">Explore our insights</h1>
      <p className="mt-4 max-w-xl">Our latest articles and practical guides are available in the Insights section.</p>
      <Link className="mt-6 underline" href="/insights">Visit Insights</Link>
    </section>
  );
}
