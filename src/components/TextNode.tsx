/**
 * TextNode Component
 * 
 * A custom node type for displaying text messages in the chatbot flow.
 * This is the default "Message" node type for sending text to users.
 * 
 * Features:
 * - Target handle (left) for incoming connections
 * - Source handle (right) for outgoing connections
 * - Displays custom text content from node data
 * - Visual feedback when selected (blue ring)
 * - Teal color scheme for easy identification
 * 
 * Node Structure:
 * - Header: Icon + "Send Message" label (teal background)
 * - Body: Displays the node's text content
 * - Handles: Left (input) and Right (output) connection points
 * 
 * Data Structure:
 * - data.text: The message text content to display
 */

"use client";

import { Handle, Position, NodeProps } from "@xyflow/react";
import { MessageCircle } from "lucide-react";

/**
 * Type definition for TextNode's data
 */
export type TextNodeData = {
  text: string; // The message text content
};

/**
 * TextNode Component
 * 
 * @param data - Node data containing the text to display
 * @param selected - Boolean indicating if this node is currently selected
 */
export default function TextNode({ data, selected }: NodeProps<TextNodeData>) {
  return (
    <div
      className={`min-w-[250px] max-w-[350px] rounded-lg shadow-lg bg-white overflow-hidden transition-all ${
        selected ? "ring-2 ring-blue-500" : ""
      }`}
    >
      {/* Target Handle (Left Side) - Receives incoming connections */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-gray-400 !border-2 !border-white"
      />
      
      {/* Node Header - Shows node type and icon */}
      <div className="bg-teal-300 px-4 py-2 flex items-center gap-2">
        <MessageCircle className="w-4 h-4 text-teal-800" />
        <span className="font-semibold text-teal-900 text-sm">Send Message</span>
      </div>
      
      {/* Node Body - Displays the text content */}
      <div className="bg-white px-4 py-3 min-h-[60px]">
        <p className="text-sm text-gray-800 whitespace-pre-wrap break-words">
          {data.text || ""}
        </p>
      </div>
      
      {/* Source Handle (Right Side) - Creates outgoing connections */}
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-teal-500 !border-2 !border-white"
      />
    </div>
  );
}