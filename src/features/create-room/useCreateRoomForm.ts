import { useRef, useState } from "react";
import { DEFAULT_CURRENCY } from "@/constants/config";
import { createId } from "@/lib/id";
import { validationMessage } from "@/lib/validation";
import { createRoomFormSchema } from "@/schemas/createRoom";
import { useAuthStore } from "@/store/authStore";
import { useDashboardStore } from "@/store/dashboardStore";
import { useRoomStore } from "@/store/roomStore";
import type {
  CreateRoomFormErrors,
  CreateRoomFormValues,
} from "@/types/createRoom";

export function useCreateRoomForm() {
  const user = useAuthStore((state) => state.user);
  const [form, setForm] = useState<CreateRoomFormValues>({
    name: "",
    ownerName: user?.name ?? "",
    currency: DEFAULT_CURRENCY,
  });
  const [errors, setErrors] = useState<CreateRoomFormErrors>({});
  const saved = useRef(false);
  function change<K extends keyof CreateRoomFormValues>(
    field: K,
    value: CreateRoomFormValues[K],
  ) {
    setForm((current) => ({ ...current, [field]: value }));
    const result = createRoomFormSchema.shape[field].safeParse(value);
    setErrors((current) => ({
      ...current,
      form: undefined,
      [field]: result.success ? undefined : result.error.issues[0]?.message,
    }));
  }
  function create() {
    if (saved.current) return null;
    const parsed = createRoomFormSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: CreateRoomFormErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof CreateRoomFormValues;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      return { errors: nextErrors };
    }
    try {
      saved.current = true;
      const { name, currency, ownerName } = parsed.data;
      const room = useRoomStore
        .getState()
        .createRoom(
          { name, currency },
          { id: user?.id ?? createId("member"), name: ownerName },
        );
      useDashboardStore.getState().selectRoom(room.id);
      setErrors({});
      return { room };
    } catch (cause) {
      saved.current = false;
      const nextErrors: CreateRoomFormErrors = {
        form: validationMessage(cause),
      };
      setErrors(nextErrors);
      return { errors: nextErrors };
    }
  }
  return { form, errors, change, create };
}
