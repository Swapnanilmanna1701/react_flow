# 🤖 Chatbot Flow Builder

A powerful, intuitive drag-and-drop chatbot flow builder built with Next.js 15, React Flow, and TypeScript. Design complex conversational flows visually with multiple node types, real-time validation, and PDF export capabilities.

![Chatbot Flow Builder](https://img.shields.io/badge/Next.js-15-black) ![React](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![npm](https://img.shields.io/badge/npm-latest-red)

---

## ✨ Features

### 🎯 Core Features
- **🎨 Drag-and-Drop Interface** - Intuitive visual flow builder with drag-and-drop node placement
- **🔗 Smart Connection System** - Connect nodes with validated edge connections
- **📝 Real-time Editing** - Edit node content on-the-fly with the settings panel
- **🗑️ Node Deletion** - Select and delete nodes with automatic edge cleanup
- **✅ Save Validation** - Intelligent validation ensuring flow integrity before saving
- **📄 PDF Export** - Export your entire flow design to a high-quality PDF document

### 🧩 Node Types

The application supports 6 different node types, each designed for specific chatbot functionality:

1. **💬 Message Node** (Green)
   - Send text messages to users
   - Basic building block for conversations
   - Single output connection

2. **❓ Question Node** (Purple)
   - Ask users for input
   - Collect and process user responses
   - Single output connection

3. **🔀 Condition Node** (Amber)
   - Create branching logic in your flow
   - **Special Feature:** Has TWO output handles for true/false paths
   - Enables decision-making in conversations

4. **⚡ Action Node** (Blue)
   - Perform automated actions
   - Trigger API calls, database updates, or external integrations
   - Single output connection

5. **⏱️ Delay Node** (Orange)
   - Add time delays between messages
   - Create natural conversation pacing
   - Single output connection

6. **🛑 End Node** (Red)
   - Mark the end of a conversation flow
   - **Special Feature:** No output handle (terminal node)
   - Clearly indicates flow completion

### 🎨 Additional Features
- **📱 Responsive Design** - Works seamlessly across all screen sizes
- **🌓 Background Grid** - Visual grid for precise node placement
- **🗺️ Mini Map** - Navigate large flows easily with the mini map overview
- **🎛️ Flow Controls** - Zoom, pan, and fit view controls built-in
- **🔄 Auto-validation** - Prevents invalid flow configurations
- **🎯 Extensible Architecture** - Easily add new node types

---

## 🚀 Getting Started

### Prerequisites

Make sure you have **Node.js** (v18 or higher) and **npm** installed on your system. Check your versions:

```bash
node --version
npm --version
```

If you need to install Node.js, download it from [nodejs.org](https://nodejs.org/).

### Installation

1. **Clone the repository**
```bash
git clone <your-repository-url>
cd chatbot-flow-builder
```

2. **Install dependencies using npm**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Build for Production

```bash
# Build the application
npm run build

# Start the production server
npm start
```

---

## 📖 How to Use

### 1️⃣ Adding Nodes to the Canvas

1. **Locate the Nodes Panel** on the right side of the screen
2. **Select a node type** by clicking on one of the node cards:
   - Message Node
   - Question Node
   - Condition Node
   - Action Node
   - Delay Node
   - End Node
3. **Drag the node** onto the canvas area
4. **Drop it** at your desired position

### 2️⃣ Connecting Nodes

1. **Hover over a node** to reveal connection handles (small circles)
2. **Click and drag** from the **source handle** (right side of node)
3. **Connect to the target handle** (left side of another node)
4. **Release** to create the connection

**💡 Important Connection Rules:**
- Each node can have **only ONE outgoing connection** (except Condition nodes which have TWO)
- Nodes can have **multiple incoming connections**
- **Condition nodes** have two output handles for true/false branches
- **End nodes** have no output handles

### 3️⃣ Editing Node Content

1. **Click on any node** in the canvas
2. The **Settings Panel** will appear on the right side
3. **Type your content** in the text area
   - For Message nodes: Enter the message text
   - For Question nodes: Enter the question text
   - For other nodes: Add relevant descriptions or labels
4. Changes are **saved automatically** as you type
5. Click **"← Back to Nodes"** to return to the nodes panel

### 4️⃣ Deleting Nodes

1. **Select a node** by clicking on it
2. The **Settings Panel** will appear
3. Scroll down to find the **"Delete Node"** button (red button at the bottom)
4. Click to **delete the node**
5. All connected edges are automatically removed
6. A success notification will confirm the deletion

### 5️⃣ Saving Your Flow

1. Click the **"Save Changes"** button in the top-right corner
2. The system will **validate your flow**:
   - ✅ **Valid:** Flow saved successfully
   - ❌ **Invalid:** Error message appears if validation fails

**Validation Rules:**
- If you have multiple nodes, only **ONE node** can have an empty target handle (starting node)
- All other nodes must be connected to prevent orphaned nodes
- This ensures your flow has a clear starting point and proper structure

### 6️⃣ Exporting to PDF

1. **Design your complete flow** with all necessary nodes and connections
2. Click the **"Export PDF"** button in the top-right corner (next to Save Changes)
3. The system will:
   - Capture the entire flow canvas
   - Generate a high-quality PDF (2x scale for clarity)
   - Automatically download the file
4. **PDF filename format:** `chatbot-flow-YYYY-MM-DD.pdf`

**📄 PDF Export Features:**
- ✅ High-resolution export (2x scale)
- ✅ Captures all nodes and connections
- ✅ Preserves colors and styling
- ✅ Automatic landscape/portrait orientation based on flow dimensions
- ✅ Includes proper padding around the flow
- ✅ Light gray background matching the canvas

**💡 Tip:** Arrange your nodes neatly before exporting for the best PDF output!

---

## 🏗️ Project Structure

```
chatbot-flow-builder/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main page component
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Global styles
│   ├── components/
│   │   ├── FlowBuilder.tsx       # Main flow builder component
│   │   ├── NodesPanel.tsx        # Sidebar panel with node types
│   │   ├── SettingsPanel.tsx     # Node editing panel
│   │   ├── TextNode.tsx          # Message node component
│   │   ├── QuestionNode.tsx      # Question node component
│   │   ├── ConditionNode.tsx     # Condition node component
│   │   ├── ActionNode.tsx        # Action node component
│   │   ├── DelayNode.tsx         # Delay node component
│   │   ├── EndNode.tsx           # End node component
│   │   └── ui/                   # Shadcn UI components
│   ├── lib/
│   │   └── utils.ts              # Utility functions
│   └── hooks/                    # Custom React hooks
├── public/                       # Static assets
├── package.json                  # Dependencies (managed by npm)
├── package-lock.json             # npm lockfile
├── tsconfig.json                 # TypeScript configuration
└── next.config.ts                # Next.js configuration
```

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) - React framework with App Router
- **UI Library:** [React 19](https://react.dev/) - Latest React with concurrent features
- **Language:** [TypeScript 5](https://www.typescriptlang.org/) - Type-safe development
- **Flow Library:** [@xyflow/react](https://reactflow.dev/) - React Flow for node-based interfaces
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS framework
- **UI Components:** [Shadcn/ui](https://ui.shadcn.com/) - Accessible component library
- **Icons:** [Lucide React](https://lucide.dev/) - Beautiful icon library
- **PDF Generation:** [jsPDF](https://github.com/parallax/jsPDF) + [html2canvas](https://html2canvas.hertzen.com/) - PDF export functionality
- **Notifications:** [Sonner](https://sonner.emilkowal.ski/) - Toast notifications
- **Package Manager:** [npm](https://www.npmjs.com/) - Node package manager

---

## 🎓 Advanced Usage

### Adding New Node Types

The architecture is designed to be extensible. To add a new node type:

1. **Create a new node component** in `src/components/` (e.g., `MyCustomNode.tsx`)
2. **Add the node configuration** in `src/components/NodesPanel.tsx`:
```typescript
{
  type: "customNode",
  label: "Custom Node",
  icon: YourIcon,
  description: "Your custom node description",
  color: "bg-your-color"
}
```
3. **Register the node type** in `src/components/FlowBuilder.tsx`:
```typescript
const nodeTypes = {
  // ... existing types
  customNode: MyCustomNode,
};
```

### Customizing Node Behavior

Each node component follows the same structure:
- Uses `Handle` components from React Flow for connections
- Receives `data.text` prop for content
- Can be styled using Tailwind CSS classes
- Position of handles determines connection points

---

## 🐛 Troubleshooting

### Issue: Nodes are not draggable from the panel
**Solution:** Make sure you're clicking and dragging (not just clicking) on the node cards in the Nodes Panel.

### Issue: Cannot connect nodes
**Solution:** 
- Ensure you're dragging from a source handle (right side) to a target handle (left side)
- Remember: Each node can only have ONE outgoing connection (the new connection will replace the old one)
- End nodes cannot have outgoing connections

### Issue: Save validation fails
**Solution:** Check that only ONE node has no incoming connections (your starting node). All other nodes must be connected.

### Issue: PDF export is empty or incomplete
**Solution:** 
- Make sure you have added nodes to the canvas before exporting
- Wait for the "Generating PDF..." message to complete
- Check if your browser allows downloads

### Issue: Development server won't start
**Solution:**
```bash
# Clear cache and reinstall dependencies
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```

### Issue: Module not found errors
**Solution:**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 📝 Available Scripts

```bash
# Development
npm run dev          # Start development server (with Turbopack)

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint
```

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- [React Flow](https://reactflow.dev/) - For the excellent flow builder library
- [Shadcn/ui](https://ui.shadcn.com/) - For the beautiful UI components
- [Next.js](https://nextjs.org/) - For the amazing React framework
- [npm](https://www.npmjs.com/) - For reliable package management

---

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review existing [GitHub Issues](your-repository-url/issues)
3. Create a new issue with detailed information

---

**Built with ❤️ using Next.js 15, React Flow, and npm**