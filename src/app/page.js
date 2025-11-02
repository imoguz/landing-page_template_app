import { CACHE } from '@/utils/constants';
import { publicApi } from '@/lib/api/publicApi';
import AppImage from '@/components/common/AppImage';
import { getImageUrl } from '@/utils/helpers';

// Static generation
export const revalidate = CACHE.LANDING_STATIC;

export default async function HomePage() {
  const projects = await publicApi.getAllPublishedProjects(false);

  return (
    <main className="min-h-screen bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Project Showcase
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover all published landing pages.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>

        {/* Empty State */}
        {projects?.length === 0 && (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">📭</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              No Projects Published Yet
            </h2>
            <p className="text-gray-500">
              Publish a project to see it appear here.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

function ProjectCard({ project }) {
  // const href = project.domain
  //   ? `https://${project.domain}`
  //   : `/${project.slug}`;
  const href = `/${project.slug}`;

  const isExternal = Boolean(project.domain);

  return (
    <a
      href={href}
      className="group no-underline relative bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300"
      target={isExternal ? '_blank' : '_self'}
      rel={isExternal ? 'noopener noreferrer' : ''}
    >
      {/* Thumbnail */}
      <div className="relative w-full overflow-hidden">
        <AppImage
          src={getImageUrl(project.image?.url)}
          alt={project.title}
          width={'100%'}
          height={'100%'}
          className="object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h2 className="text-xl text-center capitalize font-semibold text-gray-800 group-hover:text-blue-600 transition-colors mb-2">
          {project.title}
        </h2>
        <p className="text-gray-600 text-sm line-clamp-2 mb-4">
          {project.domain ? (
            <span className="text-green-600 font-medium">
              Domain: {project.domain}
            </span>
          ) : (
            <>
              Description: {project.description || 'No description available'}
            </>
          )}
        </p>

        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>Section Count: {project.sections?.length || 0}</span>
          {isExternal && <span className="text-blue-500">🌐 Live</span>}
        </div>
      </div>
    </a>
  );
}
