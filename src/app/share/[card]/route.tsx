import { ImageResponse } from "next/og";
import { services } from "@/lib/services";
import { CONTACT_TITLE, HOME_TITLE } from "@/lib/site";

const cards = [
  { slug: "drape", title: HOME_TITLE },
  { slug: "contact", title: CONTACT_TITLE },
  ...services.map(({ slug, name }) => ({ slug, title: name })),
];

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return cards.map(({ slug }) => ({ card: slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ card: string }> }) {
  const { card } = await params;
  const preview = cards.find(({ slug }) => slug === card);
  if (!preview) return new Response(null, { status: 404 });

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#f3eee7", color: "#171717", padding: 84 }}>
      <div style={{ position: "absolute", right: -132, top: -84, width: 760, height: 760, display: "flex", alignItems: "center", justifyContent: "center", border: "42px solid #cfdbc2", borderRadius: 355, transform: "rotate(-24deg)" }}>
        <div style={{ width: 535, height: 535, border: "38px solid #cfdbc2", borderRadius: 244 }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 790 }}>
        <span style={{ fontSize: 46, fontWeight: 700, color: "#636b2f" }}>Drape</span>
        <span style={{ marginTop: 32, fontSize: 84, fontWeight: 700, lineHeight: 1.04 }}>{preview.title}</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
