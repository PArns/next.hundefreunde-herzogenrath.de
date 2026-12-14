import BlogCard from "@/components/blog/blog-card";
import Pagination from "@/components/blog/pagination";
import ContentBox from "@/components/layout/default-box";
import PageBaseConfiguration from "@/configuration";
import {
  GetAllBlogPostSlugs,
  GetBlogPosts,
} from "@/data-provider/contentful/provider/blog-post-provider";
import { sharedOpenGraph } from "@/configuration/metadata";
import Motds from "@/sections/motd";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamic = "force-static";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pageNr: string }>;
}): Promise<Metadata> {
  const { pageNr } = await params;
  const title = "Aktuelles rund um die Hundefreunde";
  const description =
    "Hier findet ihr alle aktuellen Neuigkeiten rund um die Hundefreunde Herzogenrath e.V.";

  return {
    title,
    description,
    openGraph: {
      ...sharedOpenGraph,
      title,
      description,
      type: "website",
    },
    alternates: {
      // Seite 1 ist inhaltsgleich mit /aktuelles
      canonical: +pageNr > 1 ? `/aktuelles/seite/${pageNr}` : "/aktuelles",
    },
  };
}

interface PostPageParams {
  pageNr: string;
}

export async function generateStaticParams(): Promise<PostPageParams[]> {
  const postsPerPage = PageBaseConfiguration().blogPostsPerPage;
  const entries: PostPageParams[] = [];
  const posts = await GetAllBlogPostSlugs();

  if (!posts) notFound();

  const pageCount = Math.ceil(posts.length / postsPerPage);

  for (let x: number = 1; x <= pageCount; x++) {
    entries.push({ pageNr: x.toString() });
  }

  return entries;
}

export default async function Aktuelles({
  params,
}: {
  params: Promise<{ pageNr: string }>;
}) {
  const { pageNr } = await params;
  const postsPerPage = PageBaseConfiguration().blogPostsPerPage;
  const activePage = +pageNr - 1;

  if (!Number.isInteger(activePage) || activePage < 0) notFound();

  const posts = await GetBlogPosts(activePage * postsPerPage, postsPerPage);

  if (!posts) notFound();

  const pageCount = Math.ceil(posts.total / postsPerPage);

  return (
    <>
      <Motds />

      <ContentBox>
        <header>
          <h1>Aktuelles rund um die Hundefreunde</h1>
        </header>
        <section>
          Hier findet ihr alle aktuellen Neuigkeiten rund um die Hundefreunde
          Herzogenrath e.V.
        </section>
      </ContentBox>

      <div className="grid grid-cols-1 gap-4 pb-4 md:grid-cols-2">
        {posts &&
          posts.posts.map((post) => <BlogCard post={post} key={post.slug} />)}
      </div>

      {pageCount > 1 && (
        <div className="mt-4 flex w-full place-content-end">
          <Pagination
            baseUrl={`/aktuelles`}
            paginationSlug="seite"
            currentPage={+pageNr}
            pageCount={pageCount}
          />
        </div>
      )}
    </>
  );
}
