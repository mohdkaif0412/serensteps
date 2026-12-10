"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChooseSessionType } from "@/components/booking/steps/ChooseSessionType";
import { ChooseMode } from "@/components/booking/steps/ChooseMode";
import { ChooseTime } from "@/components/booking/steps/ChooseTime";
import { YourDetails } from "@/components/booking/steps/YourDetails";
import { Done } from "@/components/booking/steps/Done";
import { BackLink } from "@/components/booking/shared";
import { useBookingFlow } from "@/components/booking/useBookingFlow";
import { bookingScript } from "@/lib/content/booking";
import type { PublicSessionType } from "@/lib/queries";
import { cn } from "@/lib/utils";

/**
 * The full-page booking stepper. One of two shells over `useBookingFlow` — the
 * other is the floating assistant — so anything about *what* is asked belongs
 * in the hook or the step components, never here.
 */
export function BookingFlow({
  sessionTypes,
  timeZone,
}: {
  sessionTypes: PublicSessionType[];
  timeZone: string;
}) {
  const flow = useBookingFlow(sessionTypes);
  const reduceMotion = useReducedMotion();

  const heading = bookingScript[flow.step].heading;
  const done = flow.step === "done";

  const transition = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.15 } }
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    // `@container` lets the step components size themselves from the space they
    // actually get, not from the viewport — the same components render inside a
    // 384px assistant panel. Never use `sm:`/`md:` inside a step for this reason.
    <div className="@container paper-note rounded-[0.35rem] px-5 pb-6 pt-10 sm:px-9 sm:pb-9 sm:pt-12">
      {!done && (
        <div className="mb-8">
          {/* Progress as a short path of stones: walked ones lit ember, the
              current one ringed, the rest pencilled in. Decorative — the
              "Step x of y" text carries the same information. */}
          <div className="flex items-center justify-between gap-4">
            <ol aria-hidden="true" className="flex items-center">
              {Array.from({ length: flow.totalSteps }, (_, i) => (
                <li key={i} className="flex items-center">
                  {i > 0 && (
                    <span
                      className={cn(
                        "mx-1 w-6 border-t-[1.5px] border-dashed transition-colors duration-500 @md:w-9",
                        i <= flow.stepIndex ? "border-ember/70" : "border-forest/25",
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      "block size-3.5 rounded-[45%_55%_50%_50%/55%_45%_55%_45%] transition-all duration-500 ease-soft",
                      i < flow.stepIndex && "bg-ember",
                      i === flow.stepIndex && "scale-125 bg-ember ring-4 ring-ember/20",
                      i > flow.stepIndex && "border-[1.5px] border-forest/30 bg-paper",
                    )}
                  />
                </li>
              ))}
            </ol>
            <p className="shrink-0 text-[0.95rem] font-semibold text-mint-deep">
              Step {flow.stepIndex + 1} of {flow.totalSteps}
            </p>
          </div>
          <h2 className="mt-6 font-display text-[clamp(1.7rem,2.6vw,2.2rem)] leading-[1.15] text-forest">
            {heading}
          </h2>
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={flow.step} {...transition}>
          {flow.step === "session" && <ChooseSessionType flow={flow} />}
          {flow.step === "mode" && <ChooseMode flow={flow} />}
          {flow.step === "time" && <ChooseTime flow={flow} timeZone={timeZone} />}
          {flow.step === "details" && <YourDetails flow={flow} timeZone={timeZone} />}
          {done && <Done flow={flow} timeZone={timeZone} />}
        </motion.div>
      </AnimatePresence>

      {!done && flow.stepIndex > 0 && (
        <div className="mt-8 border-t border-forest/10 pt-3">
          <BackLink onClick={flow.back} />
        </div>
      )}

      {done && (
        <div className="mt-4">
          <BackLink onClick={flow.restart} label="Book another session" />
        </div>
      )}
    </div>
  );
}
