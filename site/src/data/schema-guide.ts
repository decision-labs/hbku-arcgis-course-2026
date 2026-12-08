export interface SchemaAcronym {
  term: string;
  meaning: string;
}

export interface SchemaField {
  name: string;
  meaning: string;
  lab?: boolean;
}

export interface SchemaLayer {
  title: string;
  path?: string;
  summary?: string;
  fields: SchemaField[];
}
