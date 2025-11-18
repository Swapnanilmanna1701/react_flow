/**
 * SettingsPanel Component
 * 
 * Displays when a node is selected on the canvas.
 * Allows users to edit the node's text content and delete the node.
 * 
 * Features:
 * - Back button to return to NodesPanel
 * - Text editing with textarea
 * - Delete button to remove the node and its connections
 * 
 * Props:
 * - nodeText: Current text content of the selected node
 * - onTextChange: Callback when text is modified
 * - onBack: Callback to go back to NodesPanel
 * - onDelete: Callback to delete the selected node
 */

"use client";

import { ArrowLeft, Trash2 } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

type SettingsPanelProps = {
  nodeText: string;                    // Current text content of the node
  onTextChange: (text: string) => void; // Handler for text updates
  onBack: () => void;                   // Handler to go back to NodesPanel
  onDelete: () => void;                 // Handler to delete the selected node
};

export default function SettingsPanel({
  nodeText,
  onTextChange,
  onBack,
  onDelete,
}: SettingsPanelProps) {
  return (
    <div className="w-80 bg-white border-l border-gray-200 p-6">
      {/* Header with back button */}
      <div className="flex items-center gap-3 mb-6">
        {/* Back Button - Returns to NodesPanel */}
        <button
          onClick={onBack}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
          aria-label="Back to nodes panel"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        
        {/* Panel Title */}
        <h2 className="text-lg font-semibold text-gray-800">Message</h2>
      </div>

      {/* Settings Content */}
      <div className="space-y-4">
        {/* Text Input Section */}
        <div className="space-y-2">
          {/* Label for text input */}
          <label className="text-sm font-medium text-gray-600">Text</label>
          
          {/* Textarea for editing node text content */}
          <Textarea
            value={nodeText}
            onChange={(e) => onTextChange(e.target.value)}
            placeholder="Enter message text..."
            className="min-h-[120px] resize-none"
          />
        </div>

        {/* Delete Button
            Removes the node and all its connected edges
            Uses destructive variant for visual emphasis of destructive action */}
        <Button
          onClick={onDelete}
          variant="destructive"
          className="w-full gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Delete Node
        </Button>
      </div>
    </div>
  );
}