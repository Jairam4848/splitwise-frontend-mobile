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
} from "@/features/dashboard/schemas";
import { useRoomStore } from "@/store/roomStore";

type DashboardState = {
  selectedRoomId: string | null;
  sampleRoomId: string | null;
  contributions: Contribution[];
  plans: RoomPlan[];
  bills: ScheduledBill[];
  selectRoom: (id: string) => void;
  addContribution: (input: ContributionInput) => Contribution;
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

export const useDashboardStore = create<DashboardState>()((set) => ({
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
