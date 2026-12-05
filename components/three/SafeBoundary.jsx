"use client";
import { Component } from "react";

/** Catches any 3D failure (chunk load, WebGL, shader) and tells the parent to fall back to the CSS envelope. */
export default class SafeBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError?.(); }
  render() { return this.state.failed ? null : this.props.children; }
}
