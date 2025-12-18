import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { MappingEdge, MappingNode } from "@/types";

interface GraphState {
  nodes: MappingNode[];
  edges: MappingEdge[];
  selectedNodeId: string | null;
  isLoading: boolean;

  // Actions
  setNodes: (nodes: MappingNode[]) => void;
  setEdges: (edges: MappingEdge[]) => void;
  setSelectedNode: (nodeId: string | null) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
}

const initialState = {
  nodes: [],
  edges: [],
  selectedNodeId: null,
  isLoading: false,
};

export const useGraphStore = create<GraphState>()(
  devtools(
    (set) => ({
      ...initialState,

      setNodes: (nodes) => set({ nodes }, false, "setNodes"),
      setEdges: (edges) => set({ edges }, false, "setEdges"),
      setSelectedNode: (nodeId) =>
        set({ selectedNodeId: nodeId }, false, "setSelectedNode"),
      setLoading: (loading) => set({ isLoading: loading }, false, "setLoading"),
      reset: () => set(initialState, false, "reset"),
    }),
    { name: "graph-store" },
  ),
);
