"use client";

import { Component, type ReactNode } from "react";

interface WebGLErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface WebGLErrorBoundaryState {
  failed: boolean;
}

export class WebGLErrorBoundary extends Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  state: WebGLErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch() {
    // The static composition is intentionally silent and preserves the hero.
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
