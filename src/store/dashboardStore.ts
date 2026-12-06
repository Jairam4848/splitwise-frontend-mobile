import { create } from "zustand";
import { createId } from "@/lib/id";
import {
  contributionSchema,
  roomPlanSchema,
  scheduledBillSchema,
  type ContributionInput,
  type Contribution,
  type RoomPlan,
  type ScheduledBill,
} from "@/schemas/dashboard";
import { useRoomStore } from "@/store/roomStore";

type DashboardState = {
  selectedRoomId: string | null;
  sampleRoomId: string | null;
  contributions: Contribution[];
  plans: RoomPlan[];
  bills: ScheduledBill[];
  selectRoom: (id: string) => void;
  addContribution: (input: ContributionInput) => Contribution;
  updateContribution: (roomId: string, id: string, amount: number) => void;
  setPlan: (input: RoomPlan) => void;
  addBill: (input: ScheduledBill) => void;
  markSampleRoom: (id: string) => void;
  reset: () => void;
};

function requireRoom(id: string) {
  const room = useRoomStore.getState().rooms.find((room) => room.id === id);
  if (!room) throw new Error("Room not found");
  return room;
}

export const useDashboardStore = create<DashboardState>()((set, get) => ({
  selectedRoomId: null,
  sampleRoomId: null,
  contributions: [],
  plans: [],
  bills: [],
  selectRoom: (id) => {
    requireRoom(id);
    set({ selectedRoomId: id });
  },
  addContribution: (input) => {
    const data = contributionSchema.parse({
      ...input,
      id: createId("contribution"),
      createdAt: new Date().toISOString(),
    });
    const room = requireRoom(data.roomId);
    if (!room.members.some((member) => member.id === data.memberId))
      throw new Error("Choose a member of this room");
    set((state) => ({ contributions: [...state.contributions, data] }));
    return data;
  },
  updateContribution: (roomId, id, amount) => {
    const room = requireRoom(roomId);
    const existing = get().contributions.find(
      (item) => item.id === id && item.roomId === roomId,
    );
    if (!existing) throw new Error("Contribution no longer exists");
    if (!room.members.some((member) => member.id === existing.memberId))
      throw new Error("Member no longer belongs to this room");
    const updated = contributionSchema.parse({ ...existing, amount });
    set((state) => ({
      contributions: state.contributions.map((item) =>
        item.id === id && item.roomId === roomId ? updated : item,
      ),
    }));
  },
  setPlan: (input) => {
    const plan = roomPlanSchema.parse(input);
    requireRoom(plan.roomId);
    set((state) => ({
      plans: [
        ...state.plans.filter(
          (item) => item.roomId !== plan.roomId || item.period !== plan.period,
        ),
        plan,
      ],
    }));
  },
  addBill: (input) => {
    const bill = scheduledBillSchema.parse(input);
    requireRoom(bill.roomId);
    set((state) => ({
      bills: [...state.bills.filter((item) => item.id !== bill.id), bill],
    }));
  },
  markSampleRoom: (id) => {
    requireRoom(id);
    set({ sampleRoomId: id, selectedRoomId: id });
  },
  reset: () =>
    set({
      selectedRoomId: null,
      sampleRoomId: null,
      contributions: [],
      plans: [],
      bills: [],
    }),
}));
