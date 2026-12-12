"use client";

import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";
import { FadeInUp, StaggerContainer, StaggerItem } from "./MotionPrimitives";

export function TestimonialsSection() {
  const t = useTranslations("Landing.Testimonials");

  const stories = [
    {
      photo: "/images/testimonial-1.png",
      quote: t("quote1"),
      author: t("author1Name"),
      role: t("author1Role"),
      inst: t("author1Inst"),
      metric: t("metric1"),
    },
    {
      photo: "/images/testimonial-2.png",
      quote: t("quote2"),
      author: t("author2Name"),
      role: t("author2Role"),
      inst: t("author2Inst"),
      metric: t("metric2"),
    },
    {
      photo: "/images/testimonial-3.png",
      quote: t("quote3"),
      author: t("author3Name"),
      role: t("author3Role"),
      inst: t("author3Inst"),
      metric: t("metric3"),
    },
  ];

  return (
    <section className="bg-white text-slate-900 py-20 lg:py-28 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInUp className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0F6CBD]/20 bg-[#0F6CBD]/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F6CBD]">
            <Icon name="groups" className="text-[15px]" />
            <span>{t("eyebrow")}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            {t("title")}
          </h2>
          <p className="text-base sm:text-lg text-slate-600">{t("subhead")}</p>
        </FadeInUp>

        <StaggerContainer className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {stories.map((story) => (
            <StaggerItem key={story.author} className="flex">
              <article className="w-full rounded-3xl border border-slate-200/90 bg-slate-50/70 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="relative aspect-[16/11] overflow-hidden bg-slate-200">
                    <Image
                      src={story.photo}
                      alt={`${story.author} — ${story.inst}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-xs font-bold text-slate-900 shadow-sm">
                      <Icon name="trending_up" className="text-[15px] text-emerald-600" />
                      <span>{story.metric}</span>
                    </span>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex gap-0.5 text-amber-500 mb-3">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Icon key={idx} name="star" className="text-[16px]" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      “{story.quote}”
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-slate-200/80">
                  <p className="font-bold text-slate-900 text-sm">
                    {story.author}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {story.role} · {story.inst}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
