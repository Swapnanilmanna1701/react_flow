/**
 * Home Page Component
 * 
 * This is the main entry point of the chatbot flow builder application.
 * It renders the FlowBuilder component which contains the entire flow canvas
 * and editing functionality.
 * 
 * Key features:
 * - Client-side rendering required for React Flow interactivity
 * - Single page application with full-screen flow builder
 */

"use client";

import FlowBuilder from "@/components/FlowBuilder";

export default function Home() {
  return <FlowBuilder />;
}