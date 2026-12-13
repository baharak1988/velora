import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Share2, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { useLanguage } from '../context/LanguageContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { NotFoundPage } from './NotFoundPage';

export const ArticleDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const [copied, setCopied] = useState(false);

  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return <NotFoundPage />;
  }

  const related = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  const handleCopyShare = () => {
    try {
      navigator.clipboard?.writeText(window.location.href);
    } catch {
      // ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#F7EBDD] min-h-screen py-8 sm:py-12">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: { fa: 'مجله ولورا', en: 'Journal' }, to: '/journal' },
            { label: article.title },
          ]}
        />

        <header className="mt-6 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs text-[#947963]">
            <span className="font-semibold text-[#C99752]">{t(article.categoryLabel)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(article.publishedAt)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(article.readingTime)}</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#38251B] leading-tight text-balance">
            {t(article.title)}
          </h1>

          <p className="text-sm sm:text-base text-[#70432D] max-w-2xl mx-auto leading-relaxed">
            {t(article.excerpt)}
          </p>

          <div className="pt-2 flex items-center justify-center gap-4 text-xs text-[#947963]">
            <span>
              <strong className="text-[#38251B]">{t(article.author)}</strong> —{' '}
              {t(article.authorRole)}
            </span>
            <button
              type="button"
              onClick={handleCopyShare}
              className="inline-flex items-center gap-1.5 bg-[#FFF8F0] border border-[#EBD3B8] hover:border-[#C99752] px-3 py-1.5 rounded-lg text-[#452514] font-medium cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#C99752]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>
                {copied
                  ? t({ fa: 'لینک کپی شد', en: 'Link Copied' })
                  : t({ fa: 'اشتراک‌گذاری', en: 'Share' })}
              </span>
            </button>
          </div>
        </header>

        <div className="mt-8 rounded-3xl overflow-hidden border border-[#EBD3B8] shadow-sm aspect-[16/9] bg-[#28150E]">
          <SafeImage
            src={article.image}
            alt={t(article.title)}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Rich Editorial Body */}
        <div className="mt-10 bg-[#FFF8F0] border border-[#EBD3B8] rounded-3xl p-6 sm:p-12 space-y-8 shadow-xs">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#38251B]">
                {t(section.heading)}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm sm:text-base text-[#38251B] leading-[1.9]"
                >
                  {t(p)}
                </p>
              ))}
              {section.quote && (
                <blockquote className="my-6 p-6 rounded-2xl bg-[#F7EBDD] border border-[#C99752]/50 text-center">
                  <p className="font-editorial text-lg sm:text-xl font-semibold text-[#452514] leading-relaxed">
                    «{t(section.quote)}»
                  </p>
                </blockquote>
              )}
            </section>
          ))}
        </div>

        {/* Related Articles */}
        <section className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-editorial text-2xl font-bold text-[#38251B]">
              {t({ fa: 'مقالات مرتبط', en: 'More From The Journal' })}
            </h2>
            <Link
              to="/journal"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#70432D] hover:text-[#C99752]"
            >
              <span>{t({ fa: 'همه مقالات', en: 'All Articles' })}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((art) => (
              <Link
                key={art.id}
                to={`/journal/${art.slug}`}
                className="group bg-[#FFF8F0] border border-[#EBD3B8] rounded-2xl overflow-hidden hover:shadow-md transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EBD3B8]">
                  <SafeImage
                    src={art.image}
                    alt={t(art.title)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] text-[#947963]">
                    {t(art.categoryLabel)} · {t(art.readingTime)}
                  </p>
                  <h3 className="text-sm font-bold text-[#38251B] mt-1.5 line-clamp-2 group-hover:text-[#70432D]">
                    {t(art.title)}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
