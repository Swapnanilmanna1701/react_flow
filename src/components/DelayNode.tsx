/**
 * DelayNode Component
 * 
 * A custom node type for adding time delays in the chatbot flow.
 * Use this node to create pauses between messages for a more natural conversation.
 * 
 * Features:
 * - Target handle (left) for incoming connections
 * - Source handle (right) for outgoing connections
 * - Orange color scheme to distinguish from other node types
 * - Clock icon representing time delay
 * 
 * Use Cases:
 * - Adding thinking time between messages
 * - Simulating typing indicators
 * - Creating natural pauses in conversation
 * - Rate limiting API calls
 * - Scheduling messages
 * - Any scenario requiring a time delay
 * 
 * Data Structure:
 * - data.text: Description of delay duration (e.g., "Wait 2 seconds")
 * 
 * Note: This node represents a delay concept in the flow design.
 * Actual delay implementation would be handled in the chatbot execution engine.
 */

import { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { Clock } from "lucide-react";

/**
 * DelayNode Component
 * 
 * @param data - Node data containing the delay description
 * 
 * Note: Wrapped with memo() for performance optimization
 * Prevents unnecessary re-renders when parent updates
 */
function DelayNode({ data }: NodeProps) {
  return (
    <div className="bg-white border-2 border-orange-400 rounded-lg shadow-md min-w-[200px]">
      {/* Header with clock icon and label */}
      <div className="bg-orange-400 text-white px-4 py-2 rounded-t-md flex items-center gap-2">
        <Clock className="w-4 h-4" />
        <span className="text-sm font-medium">Delay</span>
      </div>

      {/* Body displaying the delay duration */}
      <div className="px-4 py-3">
        <p className="text-sm text-gray-700">
          {data.text || "Set delay time..."} {/* Placeholder if no text */}
        </p>
      </div>

      {/* Connection Handles */}
      
      {/* Target Handle (Left) - Receives incoming connections */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-gray-400 border-2 border-white"
      />
      
      {/* Source Handle (Right) - Creates outgoing connections */}
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-orange-400 border-2 border-white"
      />
    </div>
  );
}

// Export memoized component for better performance
export default memo(DelayNode);