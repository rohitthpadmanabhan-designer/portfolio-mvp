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
        <div className="flex items-center gap-2">
          <Input
            id="thought-suggestion"
            value={suggestion}
            onChange={(event) => setSuggestion(event.target.value)}
            placeholder="Start typing..."
            autoComplete="off"
            enterKeyHint="send"
            className="border-none bg-transparent p-0 shadow-none focus-visible:ring-0"
          />
          <img
            src="/assets/thoughts/pencil-fill.svg"
            alt=""
            width={20}
            height={20}
          />
        </div>
      </Field>
      <button type="submit" className="sr-only">
        Submit
      </button>
    </form>
  );
}
