import { BriscolaForm } from './BriscolaForm';
import { ChiamataForm } from './ChiamataForm';
import { FieldsForm } from './FieldsForm';
import { ManualForm } from './ManualForm';
import { Scala40Form } from './Scala40Form';
import type { EntryFormProps, FieldsFormContext } from './types';
import type { RoundEntry } from '@/engine/types';

type AnyEntryFormProps = EntryFormProps<RoundEntry> & FieldsFormContext;

export function EntryForm({ entry, gameId, variants, ...props }: AnyEntryFormProps) {
  switch (entry.kind) {
    case 'fields':
      return <FieldsForm entry={entry} gameId={gameId} variants={variants} {...props} />;
    case 'briscola':
      return <BriscolaForm entry={entry} {...props} />;
    case 'chiamata':
      return <ChiamataForm entry={entry} {...props} />;
    case 'scala40':
      return <Scala40Form entry={entry} {...props} />;
    case 'manual':
      return <ManualForm entry={entry} {...props} />;
  }
}
