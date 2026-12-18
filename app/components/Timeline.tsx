import { TIMELINE } from "@/config";
import { cn } from "@/lib/utils";
import AnimatedCard from "./AnimatedCard";

const Timeline: React.FC = () => {
  const timelineDom = TIMELINE.map((timeline, index) => {
    const isCurrent = index === TIMELINE.length - 1;

    const titleContent = (
      <span className="flex w-fit items-center gap-1 group/link">
        <span
          className={cn(
            "text-[15px] font-medium leading-5 text-gradient-white transition-all duration-200 min-[1120px]:text-[16px]",
            timeline.url &&
              "group-hover/link:opacity-80 group-hover/link:underline group-hover/link:decoration-white/40 group-hover/link:underline-offset-2"
          )}
        >
          {timeline.title}
        </span>
        {timeline.url && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 12 12"
            fill="none"
            className="w-3 h-3 opacity-0 -translate-y-px translate-x-0 group-hover/link:opacity-50 transition-all duration-200"
          >
            <path
              d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    );

    return (
      <div
        key={timeline.title}
        className="relative ml-4 flex shrink-0 grow flex-col border-l-2 pb-3 pl-3 [--rail:0.75rem] last:border-dashed last:border-white/20 last:pb-0 sm:ml-8 sm:pl-4 sm:[--rail:1rem] min-[1120px]:ml-10 min-[1120px]:pl-5 min-[1120px]:[--rail:1.25rem]"
      >
        <p className="relative text-xs font-medium leading-4 tracking-[0.04em] text-textGray">
          <span
            aria-hidden
            className={cn(
              "absolute top-1/2 h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full left-[calc(var(--rail)*-1-1px)]",
              isCurrent ? "border-2 border-orange bg-box" : "bg-orange"
            )}
          />
          {timeline.yearStart}
          {timeline.yearEnd ? `- ${timeline.yearEnd}` : ""}
        </p>
        {timeline.url ? (
          <a
            href={timeline.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 block w-fit cursor-pointer leading-5"
          >
            {titleContent}
          </a>
        ) : (
          <p className="mt-1.5 leading-5">{titleContent}</p>
        )}
        <p className="mt-1 text-[13px] leading-[18px] text-textGray">
          {timeline.description}
        </p>
      </div>
    );
  });

  return (
    <AnimatedCard
      id="timeline"
      className="flex h-auto min-h-full flex-col overflow-visible py-4"
      style={{ minHeight: 332 }}
    >
      {timelineDom}
    </AnimatedCard>
  );
};

export default Timeline;
