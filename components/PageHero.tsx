import Breadcrumb from "./Breadcrumb";

export default function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumb,
  meta,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  breadcrumb?: { href?: string; label: string }[];
  meta?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative">
      <div className="wrap relative pb-space-8 pt-space-6 sm:pb-space-9 sm:pt-space-7">
        {breadcrumb && <Breadcrumb items={breadcrumb} />}
        <div className="mt-space-7 sm:mt-space-8">
          <div className="anim-up stack-5" style={{ animationDelay: "0ms" }}>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mega max-w-[15ch] text-balance text-[48px] sm:text-[72px] lg:text-[88px]">
              {title}
            </h1>
            {intro && (
              <p className="max-w-[60ch] text-pretty text-[17px] leading-relaxed text-soft sm:text-[18px]">
                {intro}
              </p>
            )}
            {meta && <p className="text-[14px] font-medium text-soft">{meta}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
