import ErrorView from "@/components/ErrorView";

export const metadata = { title: "404 | Victor Mendes", robots: { index: false } };

export default function NotFound() {
  return <ErrorView kind="notFound" />;
}
