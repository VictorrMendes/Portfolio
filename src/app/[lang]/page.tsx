import { notFound } from "next/navigation";
import HomePage from "@/components/home/HomePage";
import { getGithubStats } from "@/lib/github";
import { SITE } from "@/content/site";
import { isLang } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const githubStats = await getGithubStats(SITE.githubUsername);

  return <HomePage githubStats={githubStats} lang={lang} />;
}
