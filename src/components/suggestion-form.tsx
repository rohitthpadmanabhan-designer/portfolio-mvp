"use client";

import { FormEvent, useState } from "react";

export function SuggestionForm() {
  const [suggestion, setSuggestion] = useState(""); const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent) => { event.preventDefault(); if (!suggestion.trim()) return; setSuggestion(""); setSubmitted(true); };
  return <form onSubmit={submit}><label htmlFor="thought-suggestion">{submitted ? "Thank you — noted." : "Type anything"}</label><div className="suggestion-control"><input id="thought-suggestion" value={suggestion} onChange={event => setSuggestion(event.target.value)} placeholder="Start typing..." autoComplete="off" /><button type="submit"><img src="/assets/thoughts/check-fill.svg" alt="" width="20" height="20" /><span>Submit</span></button></div></form>;
}
