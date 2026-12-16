import {
  formatMediaDate,
  getMediaOutletLinks,
  getRummerlabMediaForSite,
} from '@/lib/rummerlab-media';

export default async function Media() {
  const mediaItems = await getRummerlabMediaForSite();

  return (
    <section id="media" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <hr className="border-gray-200 mb-16" />

        <h1 className="text-5xl font-bold text-gray-700 uppercase text-center mb-16">
          Media
        </h1>

        <div className="max-w-4xl mx-auto space-y-8">
          {mediaItems.length === 0 ? (
            <p className="text-center text-gray-600">
              Media coverage is currently unavailable. See the full catalogue on{' '}
              <a
                href="https://rummerlab.com/media"
                className="text-blue-600 hover:text-blue-800"
              >
                RummerLab
              </a>
              .
            </p>
          ) : (
            mediaItems.map((item) => {
              const outletLinks = getMediaOutletLinks(item);
              const [primaryLink, ...syndicationLinks] = outletLinks;

              return (
                <article
                  key={`${item.date}-${item.source}-${item.title}`}
                  className="rounded-lg border border-gray-200 p-6"
                >
                  <p className="text-sm uppercase tracking-wide text-blue-600 mb-2">
                    {item.source}
                  </p>
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-gray-500 mb-3">
                    {formatMediaDate(item.date)}
                  </p>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  {primaryLink?.url && (
                    <a
                      href={primaryLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Read on {primaryLink.name}
                    </a>
                  )}
                  {syndicationLinks.length > 0 && (
                    <p className="mt-3 text-sm text-gray-500">
                      Also covered by{' '}
                      {syndicationLinks.map((outlet, index) => (
                        <span key={`${outlet.name}-${outlet.url}`}>
                          {index > 0 ? ', ' : ''}
                          <a
                            href={outlet.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800"
                          >
                            {outlet.name}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                </article>
              );
            })
          )}

          <p className="text-center text-gray-600">
            More coverage on{' '}
            <a
              href="https://rummerlab.com/media"
              className="text-blue-600 hover:text-blue-800"
            >
              RummerLab
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
