export interface IAutoCompletePayload {
  description: string;
  matched_substrings: ImatchedSubstrings[];
  place_id: string;
  reference: string;
  structured_formatting: IstructuredFormatting;
  terms: Iterms[];
  types: string[];
}

interface ImatchedSubstrings {
  length: number;
  offset: number;
}

interface IstructuredFormatting {
  main_text: string;
  main_text_matched_substrings: ImatchedSubstrings[];
  secondary_text: string;
}

interface Iterms {
  offset: number;
  value: string;
}
