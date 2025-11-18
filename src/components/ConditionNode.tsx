/**
 * ConditionNode Component
 * 
 * A custom node type for creating conditional branches in the chatbot flow.
 * This node allows the flow to split into two paths based on logic or conditions.
 * 
 * Special Features:
 * - ONE target handle (left) for incoming connections
 * - TWO source handles (right) for branching:
 *   - Top handle (40%): "true" path
 *   - Bottom handle (60%): "false" path
 * - Amber color scheme to distinguish from other nodes
 * - Git branch icon representing the branching logic
 * 
 * Use Cases:
 * - Check if user answered "yes" or "no"
 * - Validate user input (valid/invalid)
 * - Route based on user preferences or data
 * - Any scenario requiring if/else logic
 * 
 * Data Structure:
 * - data.text: The condition logic to evaluate
 * 
 * Important: This is the only node type with MULTIPLE source handles
 */

import { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { GitBranch } from "lucide-react";

/**
 * ConditionNode Component
 * 
 * @param data - Node data containing the condition logic text
 * 
 * Note: Wrapped with memo() for performance optimization
 * Prevents unnecessary re-renders when parent updates
 */
function ConditionNode({ data }: NodeProps) {
  return (
    <div className="bg-white border-2 border-amber-400 rounded-lg shadow-md min-w-[200px]">
      {/* Header with branch icon and label */}
      <div className="bg-amber-400 text-white px-4 py-2 rounded-t-md flex items-center gap-2">
        <GitBranch className="w-4 h-4" />
        <span className="text-sm font-medium">Condition</span>
      </div>

      {/* Body displaying the condition logic */}
      <div className="px-4 py-3">
        <p className="text-sm text-gray-700">
          {data.text || "Define condition..."} {/* Placeholder if no text */}
        </p>
      </div>

      {/* Connection Handles */}
      
      {/* Target Handle (Left) - Receives incoming connections */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-gray-400 border-2 border-white"
      />
      
      {/* Source Handle #1 (Right Top) - "True" path
          Positioned at 40% from top for visual separation */}
      <Handle
        type="source"
        position={Position.Right}
        id="true" // Unique ID for this specific handle
        style={{ top: "40%" }}
        className="w-3 h-3 bg-amber-400 border-2 border-white"
      />
      
      {/* Source Handle #2 (Right Bottom) - "False" path
          Positioned at 60% from top for visual separation */}
      <Handle
        type="source"
        position={Position.Right}
        id="false" // Unique ID for this specific handle
        style={{ top: "60%" }}
        className="w-3 h-3 bg-amber-400 border-2 border-white"
      />
    </div>
  );
}

// Export memoized component for better performance
export default memo(ConditionNode);