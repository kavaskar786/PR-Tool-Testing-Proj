import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useGraphStore } from "@/store";

describe("useGraphStore", () => {
  it("should initialize with empty state", () => {
    const { result } = renderHook(() => useGraphStore());

    expect(result.current.nodes).toEqual([]);
    expect(result.current.edges).toEqual([]);
    expect(result.current.selectedNodeId).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });

  it("should set loading state", () => {
    const { result } = renderHook(() => useGraphStore());

    act(() => {
      result.current.setLoading(true);
    });

    expect(result.current.isLoading).toBe(true);
  });

  it("should set selected node", () => {
    const { result } = renderHook(() => useGraphStore());

    act(() => {
      result.current.setSelectedNode("node-1");
    });

    expect(result.current.selectedNodeId).toBe("node-1");
  });

  it("should reset state", () => {
    const { result } = renderHook(() => useGraphStore());

    act(() => {
      result.current.setSelectedNode("node-1");
      result.current.setLoading(true);
    });

    act(() => {
      result.current.reset();
    });

    expect(result.current.selectedNodeId).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });
});
