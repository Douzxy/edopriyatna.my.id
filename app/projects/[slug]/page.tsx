import type { Metadata } from "next";
import { projects } from "@/app/data/projects-data";
import ProjectDetailClient from "@/components/project-detail-client";
import { notFound, redirect } from "next/navigation";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "spmb-student-one" || slug === "inlislite-library-vps") {
    return {
      title: "Student One Digital Ecosystem & Cloud Infrastructure – Case Study | Edo Priyatna",
      description: "Unified production education platform and Linux Cloud VPS infrastructure.",
    };
  }
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found – Edo Priyatna",
      description: "The requested project could not be found.",
    };
  }

  const title = `${project.title} – Case Study | Edo Priyatna`;
  const description = project.description.id || project.description.en;
  const imageUrl = project.image.startsWith("http")
    ? project.image
    : `https://edopriyatna.my.id${project.image}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://edopriyatna.my.id/projects/${project.slug}`,
      siteName: "Edo Priyatna Portfolio",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "spmb-student-one" || slug === "inlislite-library-vps") {
    redirect("/projects/studentoneislamicschool");
  }
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient slug={slug} />;
}
