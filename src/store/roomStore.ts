import { create } from "zustand";
import { createId } from "@/lib/id";
import { requireRoomMaintainer } from "@/lib/roomPermissions";
import {
  createRoomSchema,
  memberSchema,
  nameSchema,
  roomSchema,
} from "@/lib/validation";
import type { CreateRoomInput, Member, Room } from "@/types/room";

type RoomState = {
  rooms: Room[];
  createRoom: (input: CreateRoomInput, owner: Member) => Room;
  renameRoom: (roomId: string, name: string) => void;
  setMaintainer: (roomId: string, memberId: string) => void;
  addMember: (roomId: string, member: Member) => void;
  reset: () => void;
};

export const useRoomStore = create<RoomState>()((set, get) => ({
  rooms: [],
  createRoom: (input, owner) => {
    const room = roomSchema.parse({
      ...createRoomSchema.parse(input),
      id: createId("room"),
      members: [memberSchema.parse(owner)],
      maintainerId: owner.id,
      createdAt: new Date().toISOString(),
    });
    set((state) => ({ rooms: [...state.rooms, room] }));
    return room;
  },
  renameRoom: (roomId, name) => {
    const parsed = nameSchema.parse(name);
    if (!get().rooms.some((room) => room.id === roomId))
      throw new Error("Room not found");
    set((state) => ({
      rooms: state.rooms.map((room) =>
        room.id === roomId ? { ...room, name: parsed } : room,
      ),
    }));
  },
  setMaintainer: (roomId, memberId) => {
    const room = get().rooms.find((item) => item.id === roomId);
    if (!room) throw new Error("Room not found");
    requireRoomMaintainer(room);
    if (!room.members.some((member) => member.id === memberId))
      throw new Error("Choose a member of this room");
    set((state) => ({
      rooms: state.rooms.map((item) =>
        item.id === roomId ? { ...item, maintainerId: memberId } : item,
      ),
    }));
  },
  addMember: (roomId, input) => {
    const member = memberSchema.parse(input);
    const room = get().rooms.find((item) => item.id === roomId);
    if (!room) throw new Error("Room not found");
    if (room.members.some((item) => item.id === member.id))
      throw new Error("Member already exists");
    set((state) => ({
      rooms: state.rooms.map((item) =>
        item.id === roomId
          ? { ...item, members: [...item.members, member] }
          : item,
      ),
    }));
  },
  reset: () => set({ rooms: [] }),
}));
