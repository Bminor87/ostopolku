import { SevenPRing } from '@/components/deck/seven-p-ring';
import { sevenP } from '@/data/markkinointimix/sections';

const waveBars = Array.from(
    { length: 56 },
    (_, index) => 0.2 + Math.abs(Math.sin(index * 0.47)) * 0.8,
);

const allP = sevenP.map((item) => item.key);

export function Kansi() {
    return (
        <div className="absolute inset-0 flex items-center gap-16 px-28">
            <div className="flex min-w-0 flex-1 flex-col gap-9">
                <div className="flex flex-wrap items-center gap-3 text-[22px] font-medium">
                    <span className="animate-pop rounded-full bg-brand px-5 py-1.5 text-brand-foreground">
                        Oppimistehtävä 2
                    </span>
                    <span className="animate-pop rounded-full border border-white/25 px-5 py-1.5 text-muted-foreground [animation-delay:0.15s]">
                        MAR001HH1A Asiakasymmärrys ja markkinointi
                    </span>
                </div>

                <h1 className="animate-[fade-up_0.9s_0.2s_both] text-[112px] leading-[0.98] font-semibold tracking-tight">
                    Native Instruments 360
                    <span className="mt-3 block animate-shimmer bg-gradient-to-r from-brand via-segment-b to-segment-a bg-[length:200%_auto] bg-clip-text text-[84px] text-transparent">
                        ja seitsemän kilpailukeinoa
                    </span>
                </h1>

                <p className="max-w-[900px] animate-[fade-up_0.9s_0.4s_both] text-[34px] leading-snug text-pretty text-muted-foreground">
                    Markkinointimix yrityksessä, jonka tuote on alan standardi –
                    ja jonka vuosi on ollut kaikkea muuta kuin vakaa.
                </p>

                <div
                    className="flex h-16 animate-[fade-up_0.9s_0.55s_both] items-end gap-1"
                    aria-hidden
                >
                    {waveBars.map((height, index) => (
                        <span
                            key={index}
                            className="w-2.5 origin-bottom animate-wave rounded-full bg-gradient-to-t from-brand to-segment-a"
                            style={{
                                height: `${height * 100}%`,
                                animationDelay: `${index * 0.06}s`,
                            }}
                        />
                    ))}
                </div>

                <p className="animate-[fade-up_0.9s_0.7s_both] text-[26px] text-muted-foreground">
                    <span className="font-semibold text-foreground">
                        Jesse Hellman
                    </span>{' '}
                    · Haaga-Helia ammattikorkeakoulu · joulukuu 2026
                </p>
            </div>

            <SevenPRing
                size={640}
                highlights={allP}
                showLabels
                className="shrink-0 animate-[deck-zoom-in_1.4s_0.3s_both]"
            >
                <span className="animate-deck-pulse text-[120px] font-semibold tracking-tight">
                    7P
                </span>
            </SevenPRing>
        </div>
    );
}
