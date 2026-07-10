"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/locale-context";
import {
  getDailySummary,
  getSuggestedPrompts,
  getAiResponse,
  getAiFeatureCategories,
} from "@/features/mediflow/mock/aiInsights";
import { AIInsightCard } from "@/features/mediflow/components/ui/ai-insight-card";

interface Turn {
  question: string;
  answer: string;
}

export default function AssistantPage() {
  const { locale, t } = useLocale();
  const [input, setInput] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [thinking, setThinking] = useState(false);

  const suggested = getSuggestedPrompts(locale);
  const categories = getAiFeatureCategories(locale);

  function ask(question: string) {
    const q = question.trim();
    if (!q || thinking) return;
    setThinking(true);
    setInput("");
    setTimeout(() => {
      setTurns((prev) => [...prev, { question: q, answer: getAiResponse(q, locale) }]);
      setThinking(false);
    }, 550);
  }

  return (
    <div className="px-9 py-7 pb-16">
      <div className="mb-5">
        <div className="text-[22px] font-bold tracking-tight text-foreground">{t.assistant.title}</div>
        <div className="mt-1 text-[13.5px] text-muted-foreground">{t.assistant.subtitle}</div>
      </div>

      <AIInsightCard title={t.assistant.dailySummaryTitle} className="mb-6">
        {getDailySummary(locale)}
      </AIInsightCard>

      <div className="mb-6.5 rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-3.5 flex items-center gap-2">
          <div className="flex size-5 items-center justify-center rounded-[5px] bg-[oklch(0.55_0.12_180)]">
            <Sparkles className="size-3 text-white" />
          </div>
          <div className="text-[14.5px] font-bold text-foreground">{t.assistant.askTitle}</div>
          <span className="rounded-md bg-[oklch(0.95_0.02_185)] px-2 py-1 text-[10.5px] font-bold uppercase tracking-wide text-[oklch(0.5_0.1_185)]">
            {t.assistant.copilotBadge}
          </span>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="flex items-center gap-2.5 rounded-[11px] border border-border bg-muted/30 px-4 py-1"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.assistant.askPlaceholder}
            className="h-11 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
          />
          <Button type="submit" size="sm" disabled={!input.trim() || thinking} className="shrink-0">
            {thinking ? t.assistant.thinking : t.assistant.ask}
          </Button>
        </form>

        <div className="mt-3.5 flex flex-wrap gap-2">
          {suggested.map((p) => (
            <button
              key={p}
              onClick={() => ask(p)}
              className="rounded-full border border-border bg-card px-3.5 py-1.5 text-[12.5px] text-foreground/80 transition-colors hover:border-primary/40 hover:text-primary"
            >
              {p}
            </button>
          ))}
        </div>

        {(turns.length > 0 || thinking) && (
          <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4">
            {turns.map((turn, i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="self-end rounded-2xl rounded-br-sm bg-primary px-4 py-2 text-[13px] font-medium text-primary-foreground">
                  {turn.question}
                </div>
                <div className="flex items-start gap-2.5 self-start rounded-2xl rounded-bl-sm bg-muted px-4 py-2.5 text-[13px] leading-relaxed text-foreground/85">
                  <Sparkles className="mt-0.5 size-3.5 shrink-0 text-primary" />
                  <span>{turn.answer}</span>
                </div>
              </div>
            ))}
            {thinking && (
              <div className="flex items-center gap-1.5 self-start rounded-2xl rounded-bl-sm bg-muted px-4 py-2.5">
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.3s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.15s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60" />
              </div>
            )}
          </div>
        )}
      </div>

      {categories.map((cat) => (
        <div key={cat.name} className="mb-6.5">
          <div className="mb-3.5 text-[14.5px] font-bold text-foreground">{cat.name}</div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {cat.features.map((f) => (
              <div key={f.title} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-[30px] shrink-0 items-center justify-center rounded-[9px]" style={{ background: "var(--mf-visit-teal-bg)" }}>
                    <Sparkles className="size-3.5 text-[oklch(0.55_0.12_180)]" />
                  </div>
                  <div className="text-[13.5px] font-bold text-foreground">{f.title}</div>
                </div>
                <div className="text-[12.5px] leading-relaxed text-muted-foreground">{f.desc}</div>
                <div className="rounded-[10px] bg-muted/60 p-3 text-[12.5px] leading-relaxed text-foreground/80">
                  {f.sample}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
