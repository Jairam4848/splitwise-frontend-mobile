import { Keyboard } from "react-native";
import { DashboardSheet } from "@/components/dashboard/DashboardSheet";
import type { Room } from "@/types/room";
import { ExpenseForm } from "./ExpenseForm";

export function AddExpenseSheet({
  room,
  visible,
  onClose,
  onSaved,
}: {
  room: Room;
  visible: boolean;
  onClose: () => void;
  onSaved?: () => void;
}) {
  function close() {
    Keyboard.dismiss();
    onClose();
  }
  return (
    <DashboardSheet title="Add an expense" visible={visible} onClose={close}>
      {visible ? (
        <ExpenseForm
          key={room.id}
          room={room}
          showHeading={false}
          onSaved={() => {
            onSaved?.();
            close();
          }}
        />
      ) : null}
    </DashboardSheet>
  );
}
