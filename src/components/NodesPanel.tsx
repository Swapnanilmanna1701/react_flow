/**
 * NodesPanel Component
 * 
 * Displays the available node types that can be dragged onto the flow canvas.
 * Provides an extensible architecture for adding new node types.
 * 
 * Features:
 * - Displays all available node types with icons and descriptions
 * - Drag-and-drop functionality to create nodes on the canvas
 * - Easy to extend by adding new entries to availableNodeTypes array
 * 
 * How to Add a New Node Type:
 * 1. Import the icon from lucide-react
 * 2. Add a new entry to availableNodeTypes array with:
 *    - type: string matching the nodeTypes key in FlowBuilder
 *    - label: display name for the node
 *    - icon: Lucide icon component
 *    - description: optional tooltip text
 * 3. Create the corresponding custom node component
 * 4. Register it in FlowBuilder's nodeTypes object
 */

"use client";

import { 
  MessageCircle, 
  LucideIcon, 
  HelpCircle, 
  GitBranch, 
  Zap, 
  Clock, 
  CircleStop 
} from "lucide-react";

/**
 * Interface defining the structure of a node type configuration
 */
interface NodeTypeConfig {
  type: string;           // Unique identifier matching nodeTypes in FlowBuilder
  label: string;          // Display name shown in the panel
  icon: LucideIcon;       // Lucide React icon component
  description?: string;   // Optional description shown below the label
}

/**
 * Available node types configuration
 * 
 * This array defines all node types that appear in the panel.
 * Each entry represents a draggable node type that can be added to the flow.
 * 
 * Node Types:
 * - Message: Send a text message to the user
 * - Question: Ask for user input and collect responses
 * - Condition: Branch the flow based on logic/conditions (has 2 output handles)
 * - Action: Perform an automated action (API call, database update, etc.)
 * - Delay: Add a time delay between messages for natural conversation flow
 * - End: Terminal node that ends the conversation (no output handle)
 */
const availableNodeTypes: NodeTypeConfig[] = [
  {
    type: "textNode",
    label: "Message",
    icon: MessageCircle,
    description: "Send a text message",
  },
  {
    type: "questionNode",
    label: "Question",
    icon: HelpCircle,
    description: "Ask for user input",
  },
  {
    type: "conditionNode",
    label: "Condition",
    icon: GitBranch,
    description: "Branch based on logic",
  },
  {
    type: "actionNode",
    label: "Action",
    icon: Zap,
    description: "Perform an action",
  },
  {
    type: "delayNode",
    label: "Delay",
    icon: Clock,
    description: "Add a time delay",
  },
  {
    type: "endNode",
    label: "End",
    icon: CircleStop,
    description: "End conversation",
  },
];

export default function NodesPanel() {
  /**
   * Handle drag start event
   * Stores the node type in the drag data transfer object
   * This data is retrieved in FlowBuilder's onDrop handler
   * 
   * @param event - React drag event
   * @param nodeType - Type identifier for the node being dragged
   */
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    // Store the node type so FlowBuilder knows what to create
    event.dataTransfer.setData("application/reactflow", nodeType);
    // Set the drag effect to "move" cursor
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-6 overflow-y-auto">
      {/* Panel Header */}
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Nodes</h2>
      
      {/* Node Types List */}
      <div className="space-y-3">
        {availableNodeTypes.map((nodeType) => {
          // Get the icon component for this node type
          const Icon = nodeType.icon;
          
          return (
            <div
              key={nodeType.type}
              className="border-2 border-indigo-300 rounded-lg p-6 cursor-move hover:border-indigo-400 hover:bg-indigo-50/50 transition-colors flex flex-col items-center gap-3"
              draggable // Make the element draggable
              onDragStart={(e) => onDragStart(e, nodeType.type)}
            >
              {/* Node Icon */}
              <Icon className="w-8 h-8 text-indigo-500" />
              
              {/* Node Label and Description */}
              <div className="text-center">
                <span className="text-indigo-600 font-medium block">
                  {nodeType.label}
                </span>
                {nodeType.description && (
                  <span className="text-xs text-gray-500 mt-1 block">
                    {nodeType.description}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}