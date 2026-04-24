export type VisualizerType =
  | 'array'
  | 'linked-list'
  | 'tree'
  | 'graph'
  | 'stack'
  | 'queue'
  | 'dp-table'
  | 'hash-table';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type BigO = 'O(1)' | 'O(log n)' | 'O(n)' | 'O(n log n)' | 'O(n²)' | 'O(2ⁿ)';
export type CellState = 'default' | 'compare' | 'swap' | 'sorted' | 'pivot' | 'current' | 'found' | 'eliminated';
export type NodeState = 'unvisited' | 'visiting' | 'visited' | 'highlighted' | 'current' | 'found';
export type EdgeState = 'unvisited' | 'active' | 'tree' | 'back' | 'cross';

// ── Array Renderer ──────────────────────────────────────────────
export interface ArrayCell {
  value: number;
  state: CellState;
  label?: string;
}

export interface ArrayPointer {
  index: number;
  label: string;
  color?: string;
}

export interface ArrayVisualizerState {
  cells: ArrayCell[];
  pointers: ArrayPointer[];
  swapIndices?: [number, number];
  highlightRange?: [number, number]; // [start, end] inclusive
}

// ── Tree Renderer ────────────────────────────────────────────────
export interface TreeNodeState {
  id: string;
  value: number | string;
  state: NodeState;
  parentId?: string;
  left?: string;  // child node id
  right?: string; // child node id
}

export interface TreeVisualizerState {
  nodes: TreeNodeState[];
  highlightedNodes: string[];
  highlightedEdges: string[];       // "parentId-childId"
  currentNodeId?: string;
  comparisonNodeId?: string;
  message?: string;
}

// ── Graph Renderer ───────────────────────────────────────────────
export interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  state: NodeState;
}

export interface GraphEdge {
  from: string;
  to: string;
  state: EdgeState;
  weight?: number;
}

export interface GraphVisualizerState {
  nodes: GraphNode[];
  edges: GraphEdge[];
  queue?: string[];   // BFS queue
  stack?: string[];   // DFS stack
  visited?: string[];
}

// ── Stack Renderer ───────────────────────────────────────────────
export interface StackVisualizerState {
  items: { value: number | string; state: CellState }[];
  operation?: 'push' | 'pop' | 'peek' | null;
  operationValue?: number | string;
}

// ── Queue Renderer ───────────────────────────────────────────────
export interface QueueVisualizerState {
  items: { value: number | string; state: CellState }[];
  operation?: 'enqueue' | 'dequeue' | null;
  operationValue?: number | string;
  frontIndex?: number;
  rearIndex?: number;
}

// ── DP Table Renderer ────────────────────────────────────────────
export interface DPTableCell {
  value: number | string;
  state: CellState;
}

export interface DPTableVisualizerState {
  grid: DPTableCell[][];
  rowLabels?: string[];
  colLabels?: string[];
  currentCell?: [number, number];
  highlightedCells?: [number, number][];
}

// ── Core Frame ───────────────────────────────────────────────────
export interface VisualizerFrame {
  stepIndex: number;
  title: string;
  explanation: string;
  narrationText: string;
  codeHighlightLines: number[];
  audioFile?: string;

  arrayState?: ArrayVisualizerState;
  treeState?: TreeVisualizerState;
  graphState?: GraphVisualizerState;
  stackState?: StackVisualizerState;
  queueState?: QueueVisualizerState;
  dpTableState?: DPTableVisualizerState;
}

// ── YouTube ──────────────────────────────────────────────────────
export interface YouTubeVideo {
  videoId: string;
  title: string;
  channelName: string;
  duration: string;
  description: string;
}

// ── Real World Example ───────────────────────────────────────────
export interface RealWorldExample {
  title: string;          // "Sorting exam results"
  scenario: string;       // Narrative of the problem
  howItApplies: string;   // How this DSA concept solves it
  emoji: string;          // Visual anchor
}

// ── Topic ────────────────────────────────────────────────────────
export interface DSATopic {
  id: string;
  slug: string;
  title: string;
  categorySlug: string;
  difficulty: Difficulty;
  timeComplexity: { best: string; average: string; worst: string };
  spaceComplexity: string;
  description: string;
  pseudocode: string[];
  visualizerType: VisualizerType;
  steps: VisualizerFrame[];
  videos: YouTubeVideo[];
  relatedProblems: string[];
  prerequisites: string[];
  tags: string[];
  realWorldExamples: RealWorldExample[];
  customInputType?: 'bubble-sort' | 'selection-sort' | 'insertion-sort' | 'binary-search' | 'other';
}

// ── Category ─────────────────────────────────────────────────────
export interface DSACategory {
  id: string;
  slug: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  topics: DSATopic[];
}
