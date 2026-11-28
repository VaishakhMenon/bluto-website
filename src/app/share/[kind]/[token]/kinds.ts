/**
 * Everything shared from the app except shopping lists (which keep
 * share/grocery). The key is the link's path: https://bluto.co/share/<path>/<token>,
 * the `path` of each adapter in the app's backend (services/sharing).
 *
 * `what` finishes "Sam shared ___ with you on Bluto."
 */
export const KINDS = {
  tool: { what: "a tool" },
  list: { what: "a task list" },
  reminder: { what: "a reminder" },
  note: { what: "a note" },
  collection: { what: "a collection of links" },
  subscription: { what: "a family plan" },
  budget: { what: "a budget" },
  routine: { what: "a workout routine" },
  progress: { what: "their training" },
  body: { what: "their body progress" },
} as const;

export type ShareKind = keyof typeof KINDS;

export const isShareKind = (kind: string): kind is ShareKind =>
  Object.prototype.hasOwnProperty.call(KINDS, kind);
