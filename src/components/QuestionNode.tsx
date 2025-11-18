/**
 * QuestionNode Component
 * 
 * A custom node type for asking questions and collecting user input in the chatbot flow.
 * Use this node when you need to gather information from users.
 * 
 * Features:
 * - Target handle (left) for incoming connections
 * - Source handle (right) for outgoing connections
 * - Purple color scheme to distinguish from message nodes
 * - Help circle icon for visual identification
 * 
 * Use Cases:
 * - Asking user for their name, email, or other information
 * - Collecting feedback or preferences
 * - Any scenario where user input is required
 * 
 * Data Structure:
 * - data.text: The question text to ask the user
 */

import { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";
import { HelpCircle } from "lucide-react";

/**
 * QuestionNode Component
 * 
 * @param data - Node data containing the question text
 * 
 * Note: Wrapped with memo() for performance optimization
 * Prevents unnecessary re-renders when parent updates
 */
function QuestionNode({ data }: NodeProps) {
  return (
    <div className="bg-white border-2 border-purple-400 rounded-lg shadow-md min-w-[200px]">
      {/* Header with question icon and label */}
      <div className="bg-purple-400 text-white px-4 py-2 rounded-t-md flex items-center gap-2">
        <HelpCircle className="w-4 h-4" />
        <span className="text-sm font-medium">Ask Question</span>
      </div>

      {/* Body displaying the question text */}
      <div className="px-4 py-3">
        <p className="text-sm text-gray-700">
          {data.text || "Enter question..."} {/* Placeholder if no text */}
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
        className="w-3 h-3 bg-purple-400 border-2 border-white"
      />
    </div>
  );
}

// Export memoized component for better performance
export default memo(QuestionNode);