/**
 * ActionNode Component
 * 
 * A custom node type for performing automated actions in the chatbot flow.
 * Use this node to trigger operations that don't require direct user interaction.
 * 
 * Features:
 * - Target handle (left) for incoming connections
 * - Source handle (right) for outgoing connections
 * - Blue color scheme to distinguish from other node types
 * - Lightning bolt icon representing action/automation
 * 
 * Use Cases:
 * - Making API calls to external services
 * - Updating database records
 * - Sending emails or notifications
 * - Performing calculations or data processing
 * - Triggering webhooks or integrations
 * - Any automated operation in the flow
 * 
 * Data Structure:
 * - data.text: Description of the action to perform
 */

import { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { Zap } from "lucide-react";

/**
 * ActionNode Component
 * 
 * @param data - Node data containing the action description
 * 
 * Note: Wrapped with memo() for performance optimization
 * Prevents unnecessary re-renders when parent updates
 */
function ActionNode({ data }: NodeProps) {
  return (
    <div className="bg-white border-2 border-blue-400 rounded-lg shadow-md min-w-[200px]">
      {/* Header with lightning bolt icon and label */}
      <div className="bg-blue-400 text-white px-4 py-2 rounded-t-md flex items-center gap-2">
        <Zap className="w-4 h-4" />
        <span className="text-sm font-medium">Action</span>
      </div>

      {/* Body displaying the action description */}
      <div className="px-4 py-3">
        <p className="text-sm text-gray-700">
          {data.text || "Define action..."} {/* Placeholder if no text */}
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
        className="w-3 h-3 bg-blue-400 border-2 border-white"
      />
    </div>
  );
}

// Export memoized component for better performance
export default memo(ActionNode);