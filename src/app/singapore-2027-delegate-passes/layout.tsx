import type { Metadata } from "next";
import { SINGAPORE_2027_VENUE } from "@/lib/singapore-2027";
import { SG_IMAGE } from "../singapore-2027/seo";

const TITLE = "Delegate Passes | LexTalk World APAC Singapore 2027";
const DESCRIPTION = `Choose a delegate pass for LexTalk World APAC Singapore on 4 February 2027 at ${SINGAPORE_2027_VENUE}.`;
const PATH = "/singapore-2027-delegate-passes";

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: PATH },
    openGraph: {
        type: "website",
        url: PATH,
        siteName: "LexTalk World",
        title: TITLE,
        description: DESCRIPTION,
        images: [SG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SG_IMAGE.url] },
};

export default function SingaporeDelegatePassesLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
