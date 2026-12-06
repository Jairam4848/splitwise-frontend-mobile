import { create } from "zustand";
import { createId } from "@/lib/id";
import { requireRoomMaintainer } from "@/lib/roomPermissions";
import {
  contributionSchema,
  monthlyBudgetSchema,
  type MonthlyBudget,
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
  monthlyBudgets: MonthlyBudget[];
  setMonthlyBudget: (input: MonthlyBudget) => void;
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
  monthlyBudgets: [],
  setMonthlyBudget: (input) => {
    const budget = monthlyBudgetSchema.parse(input);
    const room = requireRoom(budget.roomId);
    requireRoomMaintainer(room);
    if (
      budget.memberIds.some(
        (id) => !room.members.some((member) => member.id === id),
      )
    )
      throw new Error("Choose current room members for the budget");
    set((state) => ({
      monthlyBudgets: [
        ...state.monthlyBudgets.filter(
          (item) =>
            item.roomId !== budget.roomId || item.period !== budget.period,
        ),
        budget,
      ],
    }));
  },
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
    requireRoomMaintainer(requireRoom(plan.roomId));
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
      monthlyBudgets: [],
      plans: [],
      bills: [],
    }),
}));
