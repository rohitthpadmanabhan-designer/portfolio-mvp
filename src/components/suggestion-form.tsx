"use client";

import { FormEvent, useState } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function SuggestionForm() {
  const [suggestion, setSuggestion] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!suggestion.trim()) return;
    setSuggestion("");
    setSubmitted(true);
  };

  return (
    <form onSubmit={submit}>
      <Field>
        <FieldLabel htmlFor="thought-suggestion">
          {submitted ? "Thank you — noted." : "Type Anything"}
        </FieldLabel>
        <Input
          id="thought-suggestion"
          value={suggestion}
          onChange={(event) => setSuggestion(event.target.value)}
          placeholder="Start typing..."
          autoComplete="off"
          enterKeyHint="send"
          className="h-auto rounded-none border-none bg-transparent p-0 shadow-none focus-visible:ring-0 dark:bg-transparent"
        />
      </Field>
      <button type="submit" className="sr-only">
        Submit
      </button>
    </form>
  );
}
