import { Header, Footer } from "@/components/layout";

// No force-dynamic here on purpose.
//
// It used to sit here to get past build-time Supabase errors, but it forced
// every public page to be rendered per request, so nothing could be cached at
// the edge and every visitor and every crawl hit the origin. The build-time
// problem it worked around is handled where it belongs: createAdminClient()
// returns a mock client when the Supabase env vars are missing, so a build
// without them produces empty lists instead of throwing. Product pages opt
// into ISR with their own `export const revalidate = 60`; the rest of the shop
// is static.

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
