const MODE_BADGE_LABELS: Record<string, string> = {
  chat: "Chat",
  ask_questions: "Ask Questions",
  deep_solve: "Deep Solve",
  deep_question: "Quiz Generation",
  deep_research: "Deep Research",
  math_animator: "Math Animator",
  video_lesson: "Video Lesson",
  visualize: "Visualize",
  mastery_path: "Mastery Path",
  immersive_reading: "Immersive Reading",
};

// Returns the i18n key (and a sensible fallback) for the capability badge
// shown above the user's message. Callers must run `t(...)` on the result.
// Exported so the turn navigator's hover card labels a turn with exactly
// the same wording the bubble carries.
//
// A capability with no entry is title-cased rather than printed raw: an
// unlisted mode used to surface its internal id ("immersive_reading") in the
// conversation, which reads as a bug to everyone who sees it.
export function getModeBadgeLabel(capability?: string | null): string {
  if (!capability) return MODE_BADGE_LABELS.chat;
  const known = Object.hasOwn(MODE_BADGE_LABELS, capability) && MODE_BADGE_LABELS[capability];
  if (known) return known;
  return capability
    .split("_")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}
