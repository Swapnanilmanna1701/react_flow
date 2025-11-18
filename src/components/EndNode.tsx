/**
 * EndNode Component
 * 
 * A custom node type for terminating the chatbot conversation flow.
 * This is a terminal node - it has NO outgoing connections.
 * 
 * Special Features:
 * - Target handle (left) for incoming connections only
 * - NO source handle - this is the end of the flow
 * - Red color scheme to indicate termination
 * - Circle stop icon representing end/termination
 * 
 * Use Cases:
 * - Ending a conversation naturally
 * - Completing a task or process
 * - Marking the final step in a flow
 * - Closing the chat session
 * 
 * Data Structure:
 * - data.text: Optional goodbye message or end description
 * 
 * Important: This node type should NOT have a source handle.
 * It represents the final destination in the flow.
 */

import { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { CircleStop } from "lucide-react";

/**
 * EndNode Component
 * 
 * @param data - Node data containing the end message/description
 * 
 * Note: Wrapped with memo() for performance optimization
 * Prevents unnecessary re-renders when parent updates
 */
function EndNode({ data }: NodeProps) {
  return (
    <div className="bg-white border-2 border-red-400 rounded-lg shadow-md min-w-[200px]">
      {/* Header with stop icon and label */}
      <div className="bg-red-400 text-white px-4 py-2 rounded-t-md flex items-center gap-2">
        <CircleStop className="w-4 h-4" />
        <span className="text-sm font-medium">End</span>
      </div>

      {/* Body displaying the end message */}
      <div className="px-4 py-3">
        <p className="text-sm text-gray-700">
          {data.text || "End conversation"} {/* Default end message */}
        </p>
      </div>

      {/* Connection Handles */}
      
      {/* Target Handle (Left) - Receives incoming connections */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-gray-400 border-2 border-white"
      />
      
      {/* NO SOURCE HANDLE - This is a terminal node
          End nodes should not have outgoing connections
          as they represent the end of the conversation flow */}
    </div>
  );
}

// Export memoized component for better performance
export default memo(EndNode);