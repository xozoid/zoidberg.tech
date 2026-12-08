function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export function createFootnotes<const T extends Record<string, string>>(
  notes: T,
) {
  const entries = Object.entries(notes);

  return {
    ref(key: keyof T): string {
      const number = entries.findIndex(([name]) => name === key) + 1;
      if (number === 0) throw new Error(`Unknown footnote: ${String(key)}`);
      return `<sup class="pl-0.5">[${number}]</sup>`;
    },
    list(): string {
      return `<ol>${entries
        .map(([, note]) => `<li>${escapeHtml(note)}</li>`)
        .join("")}</ol>`;
    },
  };
}
