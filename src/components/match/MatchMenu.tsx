import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';

interface MatchMenuProps {
  visible: boolean;
  onClose: () => void;
  /** Assente se la partita non si può chiudere adesso. */
  onFinish?: () => void;
  onDelete: () => void;
}

export function MatchMenu({ visible, onClose, onFinish, onDelete }: MatchMenuProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const close = () => {
    setConfirmDelete(false);
    onClose();
  };

  if (confirmDelete) {
    return (
      <Dialog visible={visible} title="Eliminare la partita?" message="I punteggi non si possono recuperare." onClose={close}>
        <Button label="Elimina" variant="danger" onPress={onDelete} />
        <Button label="Annulla" variant="secondary" onPress={close} />
      </Dialog>
    );
  }
  return (
    <Dialog visible={visible} title="Partita" onClose={close}>
      {onFinish && (
        <Button
          label="Termina adesso"
          icon="flag-checkered"
          variant="secondary"
          onPress={() => {
            onFinish();
            close();
          }}
        />
      )}
      <Button label="Elimina partita" icon="trash-can-outline" variant="danger" onPress={() => setConfirmDelete(true)} />
      <Button label="Annulla" variant="secondary" onPress={close} />
    </Dialog>
  );
}
