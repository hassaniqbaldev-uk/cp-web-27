import { getLegalDocument, legalDocuments } from "@/config/legal";
import Footer from "@/components/layout/Footer";
import LegalDocumentContent from "@/components/sections/LegalDocumentContent";
import LegalDocumentHero from "@/components/sections/LegalDocumentHero";
import { pageMetadata } from "@/lib/seo/metadata";
import { notFound } from "next/navigation";

// One page per document in config/legal.js; any other slug is a 404.
export const dynamicParams = false;

export const generateStaticParams = () =>
  legalDocuments.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;

  return pageMetadata(`/legal/${slug}`);
};

const LegalDocument = async ({ params }) => {
  const { slug } = await params;
  const document = getLegalDocument(slug);

  if (!document) notFound();

  return (
    <>
      <LegalDocumentHero document={document} />
      <LegalDocumentContent sections={document.sections} />

      <Footer />
    </>
  );
};

export default LegalDocument;
