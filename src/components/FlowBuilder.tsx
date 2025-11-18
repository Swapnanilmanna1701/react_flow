/**
 * FlowBuilder Component
 * 
 * The main component that orchestrates the chatbot flow builder application.
 * Manages the React Flow canvas, nodes, edges, and all user interactions.
 * 
 * Key Features:
 * - Drag-and-drop node creation from the NodesPanel
 * - Node selection and editing via SettingsPanel
 * - Single outgoing edge enforcement (one connection per node)
 * - Flow validation before saving
 * - PDF export functionality
 * - Node deletion with edge cleanup
 * - Directional arrows on edges for clear flow visualization
 * 
 * Architecture:
 * - Uses ReactFlowProvider for context
 * - Manages state for nodes, edges, and selected node
 * - Implements drag-and-drop handlers for node creation
 * - Provides callbacks for node manipulation
 */

"use client";

import { useCallback, useState, useRef } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  Node,
  Edge,
  ReactFlowProvider,
  OnConnect,
  useReactFlow,
  getNodesBounds,
  getViewportForBounds,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import TextNode from "./TextNode";
import QuestionNode from "./QuestionNode";
import ConditionNode from "./ConditionNode";
import ActionNode from "./ActionNode";
import DelayNode from "./DelayNode";
import EndNode from "./EndNode";
import NodesPanel from "./NodesPanel";
import SettingsPanel from "./SettingsPanel";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Download } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

/**
 * Register all custom node types with their corresponding components
 * These map the node type strings to their React components
 */
const nodeTypes = {
  textNode: TextNode,
  questionNode: QuestionNode,
  conditionNode: ConditionNode,
  actionNode: ActionNode,
  delayNode: DelayNode,
  endNode: EndNode,
};

/**
 * Node ID generator
 * Creates unique IDs for each new node added to the canvas
 */
let nodeId = 0;
const getId = () => `node_${nodeId++}`;

/**
 * Default edge options
 * Configures all edges to have directional arrows at the end
 * This makes the flow direction immediately clear to users
 */
const defaultEdgeOptions = {
  markerEnd: {
    type: MarkerType.ArrowClosed,
    width: 20,
    height: 20,
  },
  style: {
    strokeWidth: 2,
  },
};

/**
 * FlowBuilderInner Component
 * 
 * Inner component that uses React Flow hooks (must be inside ReactFlowProvider)
 * Handles all the core flow building logic and state management
 */
function FlowBuilderInner() {
  // Reference to the flow canvas wrapper for PDF export
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  
  // React Flow state management hooks for nodes and edges
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  
  // React Flow instance for coordinate transformations
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);
  
  // Track which node is currently selected for editing
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  
  // Get nodes function from React Flow context
  const { getNodes } = useReactFlow();

  /**
   * Handle edge connections between nodes
   * Enforces single outgoing edge rule: each node can only have ONE outgoing connection
   * When a new connection is made from a node, any existing outgoing edges are removed
   */
  const onConnect: OnConnect = useCallback(
    (connection: Connection) => {
      // Enforce single outgoing edge rule: remove existing edges from the same source
      if (connection.source) {
        setEdges((eds) => {
          // Filter out any existing edges from this source node
          const filteredEdges = eds.filter(
            (edge) => edge.source !== connection.source
          );
          // Add the new connection to the filtered edges
          return addEdge(connection, filteredEdges);
        });
      } else {
        // If no source, just add the edge normally
        setEdges((eds) => addEdge(connection, eds));
      }
    },
    [setEdges]
  );

  /**
   * Handle drag over event for the canvas
   * Required for drag-and-drop to work properly
   */
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  /**
   * Handle drop event when a node is dragged from the NodesPanel
   * Creates a new node at the drop position with the dragged node type
   */
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      // Get the node type from the drag data
      const type = event.dataTransfer.getData("application/reactflow");

      // Validate that we have a type and flow instance
      if (typeof type === "undefined" || !type || !reactFlowInstance) {
        return;
      }

      // Convert screen coordinates to flow coordinates
      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      // Create a new node with unique ID, type, position, and empty text data
      const newNode: Node = {
        id: getId(),
        type,
        position,
        data: { text: "" },
      };

      // Add the new node to the canvas
      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  /**
   * Handle node click event
   * Sets the clicked node as selected to show the SettingsPanel
   */
  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id);
  }, []);

  /**
   * Handle canvas pane click (clicking on empty space)
   * Deselects any selected node and returns to the NodesPanel
   */
  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  /**
   * Handle text change from SettingsPanel
   * Updates the text data for the currently selected node
   */
  const handleTextChange = useCallback(
    (text: string) => {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === selectedNodeId
            ? { ...node, data: { ...node.data, text } }
            : node
        )
      );
    },
    [selectedNodeId, setNodes]
  );

  /**
   * Handle back button click in SettingsPanel
   * Deselects the current node and returns to NodesPanel
   */
  const handleBack = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  /**
   * Handle node deletion
   * Removes the selected node and all its connected edges (both incoming and outgoing)
   * Then deselects and shows a success toast
   */
  const handleDelete = useCallback(() => {
    if (!selectedNodeId) return;

    // Remove the node from the nodes array
    setNodes((nds) => nds.filter((node) => node.id !== selectedNodeId));
    
    // Remove all edges connected to this node (as source or target)
    setEdges((eds) =>
      eds.filter(
        (edge) => edge.source !== selectedNodeId && edge.target !== selectedNodeId
      )
    );

    // Clear selection and return to nodes panel
    setSelectedNodeId(null);

    // Show success notification
    toast.success("Node deleted successfully");
  }, [selectedNodeId, setNodes, setEdges]);

  /**
   * Validate and save the flow
   * 
   * Validation Rules:
   * 1. If there's 1 or fewer nodes, always allow save (no validation needed)
   * 2. If there are multiple nodes, ensure only ONE node has no incoming edges
   *    (This node is the starting point of the flow)
   * 3. Show error if more than one node has empty target handles
   * 
   * Why this validation?
   * - Every flow should have exactly one entry point (start node)
   * - Multiple disconnected starting points indicate an incomplete/invalid flow
   */
  const validateAndSave = useCallback(() => {
    // Check if there are multiple nodes
    if (nodes.length <= 1) {
      toast.success("Flow saved successfully!");
      return;
    }

    // Find nodes with empty target handles (no incoming edges)
    // These are potential starting points of the flow
    const nodesWithoutIncomingEdges = nodes.filter((node) => {
      return !edges.some((edge) => edge.target === node.id);
    });

    // If more than one node has no incoming edges, show error
    // This means there are multiple disconnected flow chains
    if (nodesWithoutIncomingEdges.length > 1) {
      toast.error("Cannot save Flow", {
        description: "More than one node has empty target handles",
      });
      return;
    }

    // Flow is valid, show success message
    toast.success("Flow saved successfully!");
  }, [nodes, edges]);

  /**
   * Export the flow structure as a PDF document
   * 
   * Process:
   * 1. Validate that there are nodes to export
   * 2. Get the viewport element containing the flow
   * 3. Calculate bounds to capture all nodes with padding
   * 4. Use html2canvas to convert the canvas to an image
   * 5. Create a PDF with jsPDF and add the image
   * 6. Download the PDF with a timestamped filename
   * 
   * Features:
   * - Captures entire flow including all nodes and connections
   * - High quality export (2x scale)
   * - Auto-sized PDF based on flow dimensions
   * - Timestamped filename for easy organization
   */
  const exportToPDF = useCallback(async () => {
    // Validate that there are nodes to export
    if (nodes.length === 0) {
      toast.error("Cannot export empty flow", {
        description: "Please add some nodes before exporting",
      });
      return;
    }

    try {
      // Show loading notification
      toast.info("Generating PDF...", { description: "Please wait" });

      // Get the viewport element that contains the flow
      const viewportElement = reactFlowWrapper.current?.querySelector(
        ".react-flow__viewport"
      ) as HTMLElement;

      if (!viewportElement) {
        toast.error("Export failed", {
          description: "Could not find flow canvas",
        });
        return;
      }

      // Calculate bounds for all nodes to determine canvas size
      const nodesBounds = getNodesBounds(getNodes());
      const padding = 100; // Add padding around the flow for better presentation
      
      // Calculate the width and height needed to capture all nodes
      const width = nodesBounds.width + padding * 2;
      const height = nodesBounds.height + padding * 2;

      // Temporarily adjust viewport to show all nodes
      // This ensures we capture the entire flow in its best view
      const originalTransform = viewportElement.style.transform;
      viewportElement.style.transform = `translate(${padding}px, ${padding}px) scale(1)`;

      // Capture the canvas as an image using html2canvas
      const canvas = await html2canvas(viewportElement, {
        backgroundColor: "#f9fafb", // Match the flow canvas background
        scale: 2, // Higher quality export (2x resolution)
        logging: false, // Disable console logs
        width: width,
        height: height,
      });

      // Restore original transform so the view doesn't change for the user
      viewportElement.style.transform = originalTransform;

      // Convert canvas to image data URL
      const imgData = canvas.toDataURL("image/png");

      // Create PDF with appropriate dimensions
      // Automatically choose landscape or portrait based on flow dimensions
      const pdf = new jsPDF({
        orientation: width > height ? "landscape" : "portrait",
        unit: "px",
        format: [width, height],
      });

      // Add the image to the PDF (fills entire page)
      pdf.addImage(imgData, "PNG", 0, 0, width, height);

      // Generate filename with current date for easy organization
      const timestamp = new Date().toISOString().split("T")[0];
      const filename = `chatbot-flow-${timestamp}.pdf`;

      // Download the PDF file
      pdf.save(filename);

      // Show success notification with filename
      toast.success("PDF exported successfully!", {
        description: `Saved as ${filename}`,
      });
    } catch (error) {
      // Handle any errors during export
      console.error("Error exporting PDF:", error);
      toast.error("Export failed", {
        description: "An error occurred while generating the PDF",
      });
    }
  }, [nodes, getNodes, reactFlowWrapper]);

  // Get the currently selected node object (if any)
  const selectedNode = nodes.find((node) => node.id === selectedNodeId);

  return (
    <div className="flex flex-col h-screen">
      {/* Header Section */}
      <div className="bg-gray-100 border-b border-gray-200 px-6 py-4 flex justify-end gap-3">
        {/* Export PDF Button */}
        <Button
          onClick={exportToPDF}
          variant="outline"
          className="bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50 font-semibold px-6 gap-2"
        >
          <Download className="w-4 h-4" />
          Export PDF
        </Button>
        
        {/* Save Changes Button */}
        <Button
          onClick={validateAndSave}
          className="bg-white text-indigo-600 border-2 border-indigo-600 hover:bg-indigo-50 font-semibold px-6"
        >
          Save Changes
        </Button>
      </div>

      {/* Main Content Section */}
      <div className="flex flex-1 overflow-hidden">
        {/* Flow Canvas - Takes up remaining space */}
        <div className="flex-1" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
            defaultEdgeOptions={defaultEdgeOptions}
            fitView
            className="bg-gray-50"
          >
            {/* Background grid pattern */}
            <Background />
            
            {/* Zoom and pan controls */}
            <Controls />
            
            {/* Minimap for navigation */}
            <MiniMap />
          </ReactFlow>
        </div>

        {/* Right Sidebar - Conditionally shows SettingsPanel or NodesPanel */}
        {selectedNode ? (
          // Show SettingsPanel when a node is selected
          <SettingsPanel
            nodeText={selectedNode.data.text || ""}
            onTextChange={handleTextChange}
            onBack={handleBack}
            onDelete={handleDelete}
          />
        ) : (
          // Show NodesPanel when no node is selected
          <NodesPanel />
        )}
      </div>
    </div>
  );
}

/**
 * FlowBuilder Component (Root)
 * 
 * Wraps the FlowBuilderInner component with ReactFlowProvider
 * This is required to use React Flow hooks in child components
 */
export default function FlowBuilder() {
  return (
    <ReactFlowProvider>
      <FlowBuilderInner />
    </ReactFlowProvider>
  );
}